import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PartnerLocator } from '../src/components/partner-locator';
import { apiClient } from '../src/lib/api-client';

describe('PartnerLocator Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  const mockPartnerResponse = {
    query_timestamp: '2026-08-22T19:00:00Z',
    matched_count: 1,
    partners: [
      {
        partner_id: 'part_mh_01',
        partner_name: 'Mahatma Phule SC Development Corporation (Nagpur)',
        category: 'SCA',
        office_address: 'Administrative Building, Civil Lines, Nagpur, Maharashtra',
        district: 'Nagpur',
        state: 'Maharashtra',
        contact_phone: '0712-2561234',
        latitude: 21.1458,
        longitude: 79.0882,
        supported_scheme_codes: ['NSFDC-TL', 'NSFDC-MCF', 'NSFDC-MSY'],
        freshness_status: 'VERIFIED_OFFICIAL',
        verification_date: '2026-08-22',
      },
    ],
    notice: 'Partner locations verified against official directories.',
  };

  it('renders partner locator, inputs, and calls searchPartners', async () => {
    const searchSpy = vi.spyOn(apiClient, 'searchPartners').mockResolvedValue(mockPartnerResponse as any);

    render(
      <PartnerLocator
        schemeCode="NSFDC-TL"
        initialDistrict="Nagpur"
        initialState="Maharashtra"
      />
    );

    expect(screen.getByText('Authorized Channel Partner Locator & SCA Branches')).toBeInTheDocument();

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalled();
    });

    expect(screen.getByText('Mahatma Phule SC Development Corporation (Nagpur)')).toBeInTheDocument();
    expect(screen.getByText('Verified Official')).toBeInTheDocument();
    expect(screen.getByText(/0712-2561234/i)).toBeInTheDocument();
    expect(screen.getByText(/Partner locations verified against official directories/i)).toBeInTheDocument();
  });

  it('triggers new search when district input changes', async () => {
    const searchSpy = vi.spyOn(apiClient, 'searchPartners').mockResolvedValue(mockPartnerResponse as any);

    render(
      <PartnerLocator
        schemeCode="NSFDC-TL"
        initialDistrict="Nagpur"
        initialState="Maharashtra"
      />
    );

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledTimes(1);
    });

    const districtInput = screen.getByLabelText(/District Name/i);
    fireEvent.change(districtInput, { target: { value: 'Wardha' } });

    const searchBtn = screen.getByText(/Filter Partners/i);
    fireEvent.click(searchBtn);

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledTimes(2);
      expect(searchSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          district: 'Wardha',
        })
      );
    });
  });
});
