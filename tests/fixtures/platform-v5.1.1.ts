import type { FeeConstants } from '../../src/lib/types';

export const PLATFORM_V5_1_1 = {
  tag: 'v5.1.1',
  revision: 'e7af551dec01c30683dfd231822d5c350628a95f',
  committedAt: '2026-11-27T15:11:21Z',
  sourceDate: '27 Nov 2026',
  v3: {
    baseContractRegistrationFee: 10_000_000_000,
    documentTypeRegistrationFee: 2_000_000_000,
    documentTypeBaseNonUniqueIndexRegistrationFee: 1_000_000_000,
    documentTypeBaseUniqueIndexRegistrationFee: 1_000_000_000,
    documentTypeBaseContestedIndexRegistrationFee: 100_000_000_000,
    tokenRegistrationFee: 10_000_000_000,
    tokenUsesPerpetualDistributionFee: 10_000_000_000,
    tokenUsesPreProgrammedDistributionFee: 10_000_000_000,
    tokenUsesOncePerIdentityDistributionFee: 10_000_000_000,
    searchKeywordFee: 10_000_000_000,
  } satisfies FeeConstants,
};
