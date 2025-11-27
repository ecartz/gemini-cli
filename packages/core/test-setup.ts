/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Unset NO_COLOR environment variable to ensure consistent theme behavior between local and CI test runs
if (process.env['NO_COLOR'] !== undefined) {
  delete process.env['NO_COLOR'];
}

// Unset ANTIGRAVITY_CLI_ALIAS to ensure tests don't detect Antigravity as the IDE
if (process.env['ANTIGRAVITY_CLI_ALIAS'] !== undefined) {
  delete process.env['ANTIGRAVITY_CLI_ALIAS'];
}

import { setSimulate429 } from './src/utils/testUtils.js';

// Disable 429 simulation globally for all tests
setSimulate429(false);
