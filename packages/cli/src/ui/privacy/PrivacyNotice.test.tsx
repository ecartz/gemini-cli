/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { render } from '../../test-utils/render.js';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PrivacyNotice } from './PrivacyNotice.js';
import {
  AuthType,
  type Config,
  type ContentGeneratorConfig,
} from '@google/gemini-cli-core';

// Mock child components
vi.mock('./GeminiPrivacyNotice.js', () => ({
  GeminiPrivacyNotice: () => <text>GeminiPrivacyNotice</text>,
}));

vi.mock('./CloudPaidPrivacyNotice.js', () => ({
  CloudPaidPrivacyNotice: () => <text>CloudPaidPrivacyNotice</text>,
}));

vi.mock('./CloudFreePrivacyNotice.js', () => ({
  CloudFreePrivacyNotice: () => <text>CloudFreePrivacyNotice</text>,
}));

describe('PrivacyNotice', () => {
  const onExit = vi.fn();
  const mockConfig = {
    getContentGeneratorConfig: vi.fn(),
  } as unknown as Config;

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each([
    {
      authType: AuthType.USE_GEMINI,
      expectedComponent: 'GeminiPrivacyNotice',
    },
    {
      authType: AuthType.USE_VERTEX_AI,
      expectedComponent: 'CloudPaidPrivacyNotice',
    },
    {
      authType: AuthType.LOGIN_WITH_GOOGLE,
      expectedComponent: 'CloudFreePrivacyNotice',
    },
    {
      authType: 'UNKNOWN' as AuthType,
      expectedComponent: 'CloudFreePrivacyNotice',
    },
  ])(
    'renders $expectedComponent when authType is $authType',
    ({ authType, expectedComponent }) => {
      vi.mocked(mockConfig.getContentGeneratorConfig).mockReturnValue({
        authType,
      } as unknown as ContentGeneratorConfig);

      const { lastFrame } = render(
        <PrivacyNotice config={mockConfig} onExit={onExit} />,
      );

      expect(lastFrame()).toContain(expectedComponent);
    },
  );
});
