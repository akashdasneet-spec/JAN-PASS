"""
Official NSFDC Evidence Claims Seed Data (Stage 3.7)
"""

from typing import List
from app.schemas.scheme import EvidenceClaim

OFFICIAL_EVIDENCE_CLAIMS_SEED: List[EvidenceClaim] = [
    EvidenceClaim(
        evidence_id="ev_income_ceiling_2026",
        scheme_id="sch_nsfdc_tl",
        source_type="OFFICIAL_COMPENDIUM",
        source_title="NSFDC Revised Eligibility Compendium 2026",
        source_url="https://nsfdc.nic.in/en/eligibility-criteria",
        source_reference="Section 2.1 - Income Benchmark",
        verified_at="2026-08-22",
        effective_from="2026-01-01",
        claim_text="The annual family income ceiling for all NSFDC credit-based concessional schemes is ₹5.00 Lakh per annum.",
    ),
    EvidenceClaim(
        evidence_id="ev_tl_terms_2026",
        scheme_id="sch_nsfdc_tl",
        source_type="OFFICIAL_WEBSITE",
        source_title="NSFDC Term Loan Scheme Operating Guidelines",
        source_url="https://nsfdc.nic.in/en/term-loan-scheme",
        source_reference="Section 3.1 & 3.4",
        verified_at="2026-08-22",
        effective_from="2026-01-01",
        claim_text="Projects costing above ₹1.40 Lakh up to ₹50.00 Lakh are eligible for up to 90% loan assistance @ 8% p.a. interest.",
    ),
    EvidenceClaim(
        evidence_id="ev_mcf_terms_2026",
        scheme_id="sch_nsfdc_mcf",
        source_type="OFFICIAL_WEBSITE",
        source_title="NSFDC Micro Credit Finance Guidelines",
        source_url="https://nsfdc.nic.in/en/micro-credit-finance",
        source_reference="Section 1.2",
        verified_at="2026-08-22",
        effective_from="2026-01-01",
        claim_text="Micro Credit Finance provides unit assistance up to ₹1.40 Lakh @ 6.5% p.a. for small businesses and vendors.",
    ),
    EvidenceClaim(
        evidence_id="ev_msy_terms_2026",
        scheme_id="sch_nsfdc_msy",
        source_type="OFFICIAL_WEBSITE",
        source_title="NSFDC Mahila Samriddhi Yojana Charter",
        source_url="https://nsfdc.nic.in/en/mahila-samriddhi-yojana",
        source_reference="Section 1.1",
        verified_at="2026-08-22",
        effective_from="2026-01-01",
        claim_text="Mahila Samriddhi Yojana is exclusively for SC women entrepreneurs with a concessional interest rate of 4.0% p.a.",
    ),
    EvidenceClaim(
        evidence_id="ev_els_female_rebate_2026",
        scheme_id="sch_nsfdc_els",
        source_type="OFFICIAL_COMPENDIUM",
        source_title="NSFDC Educational Loan Scheme Circular",
        source_url="https://nsfdc.nic.in/en/educational-loan-scheme",
        source_reference="Section 4.1 - Female Student Concession",
        verified_at="2026-08-22",
        effective_from="2026-01-01",
        claim_text="A special interest rebate of 0.5% p.a. is provided to female SC students under the Educational Loan Scheme.",
    ),
]
