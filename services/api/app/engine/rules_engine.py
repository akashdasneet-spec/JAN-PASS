"""
JAN-PASS Deterministic Rules Engine (Stage 3.1)

Pure Python execution engine for evaluating applicant profiles against versioned scheme rulesets.
ZERO AI dependencies. ZERO network calls. ZERO database dependencies during evaluation.
"""

from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple
from enum import Enum

from app.schemas.eligibility import (
    EligibilityStatus,
    FailedRuleDetail,
    MissingInformationDetail,
    PassedRuleDetail,
    SingleSchemeEligibilityResult,
)
from app.schemas.profile import ApplicantProfile, ValueState, ValueWrapper
from app.schemas.scheme import EvidenceClaim, RuleOperator, SchemeRule, SchemeRuleSet


class FieldEvaluationResult:
    """Internal trace for single rule condition evaluation."""
    def __init__(
        self,
        rule_id: str,
        target_field: str,
        operator: RuleOperator,
        expected_value: Any,
        actual_value: Any,
        value_state: ValueState,
        is_passed: bool,
        is_failed: bool,
        is_missing: bool,
        is_verification_required: bool,
        failure_reason: str,
    ):
        self.rule_id = rule_id
        self.target_field = target_field
        self.operator = operator
        self.expected_value = expected_value
        self.actual_value = actual_value
        self.value_state = value_state
        self.is_passed = is_passed
        self.is_failed = is_failed
        self.is_missing = is_missing
        self.is_verification_required = is_verification_required
        self.failure_reason = failure_reason


def resolve_profile_field(profile: ApplicantProfile, field_path: str) -> Tuple[Any, ValueState]:
    """
    Resolves dot-notation field paths (e.g. 'identity.social_category.value' or 'financial.annual_family_income') 
    against an ApplicantProfile instance.
    Returns (resolved_value, value_state).
    """
    if not field_path:
        return None, ValueState.NOT_PROVIDED

    clean_path = field_path.strip()
    if clean_path.endswith(".value"):
        clean_path = clean_path[:-6]

    parts = clean_path.split(".")
    
    # Handle direct top-level fields
    if parts[0] == "life_goal":
        val = profile.life_goal.value if isinstance(profile.life_goal, Enum) else profile.life_goal
        return val, ValueState.KNOWN
    
    if parts[0] == "documents" and len(parts) >= 2:
        doc_type = parts[1]
        doc_status = profile.documents.get(doc_type)
        if doc_status is None:
            return None, ValueState.NOT_PROVIDED
        val = doc_status.value if isinstance(doc_status, Enum) else str(doc_status)
        return val, ValueState.KNOWN

    # Dynamic attribute traversal
    current_obj: Any = profile
    for part in parts:
        if current_obj is None:
            return None, ValueState.NOT_PROVIDED
        
        if isinstance(current_obj, dict):
            current_obj = current_obj.get(part)
        elif hasattr(current_obj, part):
            current_obj = getattr(current_obj, part)
        else:
            return None, ValueState.NOT_PROVIDED

    # Check if the resolved object is a ValueWrapper
    if isinstance(current_obj, ValueWrapper):
        val = current_obj.value
        if isinstance(val, Enum):
            val = val.value
        return val, current_obj.state
    
    if isinstance(current_obj, ValueState):
        return None, current_obj

    if current_obj is None:
        return None, ValueState.NOT_PROVIDED

    val = current_obj.value if isinstance(current_obj, Enum) else current_obj
    return val, ValueState.KNOWN


def evaluate_single_condition(
    operator: RuleOperator,
    actual_value: Any,
    expected_value: Any,
) -> bool:
    """Evaluates atomic binary and set operators safely."""
    if actual_value is None:
        return False

    act_val = actual_value.value if isinstance(actual_value, Enum) else actual_value
    exp_val = expected_value.value if isinstance(expected_value, Enum) else expected_value

    try:
        if operator == RuleOperator.EQUALS:
            return str(act_val).upper() == str(exp_val).upper() if isinstance(act_val, str) or isinstance(exp_val, str) else act_val == exp_val
        
        elif operator == RuleOperator.NOT_EQUALS:
            return str(act_val).upper() != str(exp_val).upper() if isinstance(act_val, str) or isinstance(exp_val, str) else act_val != exp_val
        
        elif operator == RuleOperator.LESS_THAN:
            return float(act_val) < float(exp_val)
        
        elif operator == RuleOperator.LESS_THAN_OR_EQUAL:
            return float(act_val) <= float(exp_val)
        
        elif operator == RuleOperator.GREATER_THAN:
            return float(act_val) > float(exp_val)
        
        elif operator == RuleOperator.GREATER_THAN_OR_EQUAL:
            return float(act_val) >= float(exp_val)
        
        elif operator == RuleOperator.BETWEEN:
            if isinstance(exp_val, (list, tuple)) and len(exp_val) == 2:
                return float(exp_val[0]) <= float(act_val) <= float(exp_val[1])
            return False
        
        elif operator == RuleOperator.IN_ARRAY:
            if isinstance(exp_val, (list, tuple, set)):
                act_str = str(act_val).upper() if isinstance(act_val, str) else act_val
                exp_set = [str(x.value if isinstance(x, Enum) else x).upper() if isinstance(x, (str, Enum)) else x for x in exp_val]
                return act_str in exp_set
            return False
        
        elif operator == RuleOperator.NOT_IN_ARRAY:
            if isinstance(exp_val, (list, tuple, set)):
                act_str = str(act_val).upper() if isinstance(act_val, str) else act_val
                exp_set = [str(x.value if isinstance(x, Enum) else x).upper() if isinstance(x, (str, Enum)) else x for x in exp_val]
                return act_str not in exp_set
            return False

    except (ValueError, TypeError):
        return False

    return False


def evaluate_rule(
    rule: SchemeRule,
    profile: ApplicantProfile,
) -> FieldEvaluationResult:
    """
    Evaluates a single SchemeRule (atomic or logical/nested) against an ApplicantProfile.
    """
    # 1. Handle Logical Operators (AND, OR, NOT) with nested rules
    if rule.logical_operator in (RuleOperator.AND, RuleOperator.OR, RuleOperator.NOT) and rule.nested_rules:
        nested_results = [evaluate_rule(r, profile) for r in rule.nested_rules]
        
        if rule.logical_operator == RuleOperator.AND:
            is_passed = all(nr.is_passed for nr in nested_results)
            is_failed = any(nr.is_failed for nr in nested_results)
            is_missing = any(nr.is_missing for nr in nested_results) and not is_failed
            is_req_ver = any(nr.is_verification_required for nr in nested_results) and not is_failed and not is_missing
        
        elif rule.logical_operator == RuleOperator.OR:
            is_passed = any(nr.is_passed for nr in nested_results)
            is_failed = all(nr.is_failed for nr in nested_results)
            is_missing = any(nr.is_missing for nr in nested_results) and not is_passed
            is_req_ver = any(nr.is_verification_required for nr in nested_results) and not is_passed and not is_missing
        
        elif rule.logical_operator == RuleOperator.NOT:
            nr = nested_results[0]
            is_passed = nr.is_failed
            is_failed = nr.is_passed
            is_missing = nr.is_missing
            is_req_ver = nr.is_verification_required

        state = ValueState.KNOWN
        if is_missing:
            state = ValueState.UNKNOWN
        elif is_req_ver:
            state = ValueState.REQUIRES_VERIFICATION

        return FieldEvaluationResult(
            rule_id=rule.rule_id,
            target_field=f"LOGICAL_{rule.logical_operator.value}",
            operator=rule.logical_operator,
            expected_value="COMPOSITE_RULE",
            actual_value="COMPOSITE_RESULT",
            value_state=state,
            is_passed=is_passed,
            is_failed=is_failed,
            is_missing=is_missing,
            is_verification_required=is_req_ver,
            failure_reason=rule.failure_reason if is_failed else "",
        )

    # 2. Handle Atomic Field Rules
    target_field = rule.target_field or ""
    actual_value, state = resolve_profile_field(profile, target_field)

    # Handle missing or uncertain value states safely
    if state in (ValueState.UNKNOWN, ValueState.NOT_PROVIDED):
        return FieldEvaluationResult(
            rule_id=rule.rule_id,
            target_field=target_field,
            operator=rule.operator or RuleOperator.EQUALS,
            expected_value=rule.expected_value,
            actual_value=actual_value,
            value_state=state,
            is_passed=False,
            is_failed=False,
            is_missing=True,
            is_verification_required=False,
            failure_reason=rule.failure_reason,
        )

    if state == ValueState.REQUIRES_VERIFICATION:
        return FieldEvaluationResult(
            rule_id=rule.rule_id,
            target_field=target_field,
            operator=rule.operator or RuleOperator.EQUALS,
            expected_value=rule.expected_value,
            actual_value=actual_value,
            value_state=state,
            is_passed=False,
            is_failed=False,
            is_missing=False,
            is_verification_required=True,
            failure_reason=rule.failure_reason,
        )

    # Evaluate operator on KNOWN / NOT_APPLICABLE value
    if rule.operator is None:
        passed = False
    else:
        passed = evaluate_single_condition(rule.operator, actual_value, rule.expected_value)

    return FieldEvaluationResult(
        rule_id=rule.rule_id,
        target_field=target_field,
        operator=rule.operator or RuleOperator.EQUALS,
        expected_value=rule.expected_value,
        actual_value=actual_value,
        value_state=state,
        is_passed=passed,
        is_failed=not passed,
        is_missing=False,
        is_verification_required=False,
        failure_reason="" if passed else rule.failure_reason,
    )


def evaluate_scheme_eligibility(
    profile: ApplicantProfile,
    rule_set: SchemeRuleSet,
    scheme_code: str = "NSFDC-SCHEME",
    evidence_map: Optional[Dict[str, EvidenceClaim]] = None,
) -> SingleSchemeEligibilityResult:
    """
    Evaluates an ApplicantProfile against a versioned SchemeRuleSet.
    Outputs a deterministic SingleSchemeEligibilityResult.
    """
    evidence_map = evidence_map or {}
    
    passed_rules: List[PassedRuleDetail] = []
    failed_rules: List[FailedRuleDetail] = []
    missing_info: List[MissingInformationDetail] = []
    verification_reqs: List[str] = []
    evidence_claims: List[EvidenceClaim] = []

    has_failed_mandatory = False
    has_missing_info = False
    has_verification_req = False

    for rule in rule_set.rules:
        res = evaluate_rule(rule, profile)
        
        # Link default or mapped evidence claim
        rule_evidence = evidence_map.get(
            rule.rule_id,
            EvidenceClaim(
                evidence_id=f"ev_{rule.rule_id}",
                scheme_id=rule_set.scheme_id,
                source_type="OFFICIAL_COMPENDIUM",
                source_title="NSFDC Scheme Guidelines 2026",
                source_url="https://nsfdc.nic.in",
                source_reference=f"Rule {rule.rule_id}",
                verified_at=rule_set.source_verified_at,
                effective_from=rule_set.effective_from,
                claim_text=f"Rule requirement: {res.target_field} {res.operator.value if res.operator else ''} {res.expected_value}",
            )
        )
        evidence_claims.append(rule_evidence)

        if res.is_passed:
            passed_rules.append(
                PassedRuleDetail(
                    rule_id=res.rule_id,
                    target_field=res.target_field,
                    field_value=res.actual_value,
                    evidence=rule_evidence,
                )
            )
        elif res.is_failed:
            if rule.is_mandatory:
                has_failed_mandatory = True
            failed_rules.append(
                FailedRuleDetail(
                    rule_id=res.rule_id,
                    target_field=res.target_field,
                    field_value=res.actual_value,
                    failure_reason=res.failure_reason,
                    evidence=rule_evidence,
                )
            )
        elif res.is_missing:
            has_missing_info = True
            missing_info.append(
                MissingInformationDetail(
                    target_field=res.target_field,
                    value_state=res.value_state.value if hasattr(res.value_state, "value") else str(res.value_state),
                    impact_description=f"Rule '{res.rule_id}' cannot be evaluated because '{res.target_field}' is {res.value_state.value if hasattr(res.value_state, 'value') else str(res.value_state)}.",
                    suggested_action=f"Please provide a valid value for '{res.target_field}'.",
                )
            )
        elif res.is_verification_required:
            has_verification_req = True
            verification_reqs.append(
                f"Field '{res.target_field}' requires official document verification for rule '{res.rule_id}'."
            )

    # Status Determination Cascade
    if has_failed_mandatory:
        status = EligibilityStatus.NOT_ELIGIBLE
    elif has_missing_info:
        status = EligibilityStatus.INSUFFICIENT_INFORMATION
    elif has_verification_req:
        status = EligibilityStatus.REQUIRES_VERIFICATION
    else:
        status = EligibilityStatus.ELIGIBLE

    return SingleSchemeEligibilityResult(
        scheme_id=rule_set.scheme_id,
        scheme_code=scheme_code,
        status=status,
        rule_set_version=rule_set.rule_set_version,
        passed_rules=passed_rules,
        failed_rules=failed_rules,
        missing_information=missing_info,
        verification_requirements=verification_reqs,
        evidence_claims=evidence_claims,
        evaluation_timestamp=datetime.now(timezone.utc).isoformat(),
    )
