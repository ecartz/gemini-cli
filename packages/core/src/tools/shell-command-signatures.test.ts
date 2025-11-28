/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from 'vitest';
import {
  getCommandPrefixes,
  matchesWithWordBoundary,
} from '../utils/shell-utils.js';

describe('Shell Command Signatures (TDD)', () => {
  describe('matchesWithWordBoundary', () => {
    it('should match exact command', () => {
      expect(matchesWithWordBoundary('npm test', 'npm test')).toBe(true);
    });

    it('should match prefix followed by space', () => {
      expect(matchesWithWordBoundary('npm test --coverage', 'npm test')).toBe(
        true,
      );
    });

    it('should NOT match prefix followed by non-space character', () => {
      expect(matchesWithWordBoundary('npm tester', 'npm test')).toBe(false);
      expect(matchesWithWordBoundary('npm test-script', 'npm test')).toBe(
        false,
      );
    });

    it('should match root command followed by space', () => {
      expect(matchesWithWordBoundary('npm install', 'npm')).toBe(true);
    });

    it('should match root command exactly', () => {
      expect(matchesWithWordBoundary('npm', 'npm')).toBe(true);
    });

    it('should NOT match if prefix is longer than command', () => {
      expect(matchesWithWordBoundary('npm', 'npm test')).toBe(false);
    });

    it('should handle multiple spaces correctly if normalized', () => {
      // Assuming the input command is already normalized or the function handles it
      // For this low-level function, we might expect strict string matching on the normalized inputs
      expect(matchesWithWordBoundary('npm  test', 'npm')).toBe(true);
    });
  });

  describe('getCommandPrefixes', () => {
    it('should return all prefixes for a simple command', () => {
      const prefixes = getCommandPrefixes('npm run build');
      expect(prefixes).toEqual(['npm', 'npm run', 'npm run build']);
    });

    it('should handle flags', () => {
      const prefixes = getCommandPrefixes('npm test --coverage');
      expect(prefixes).toEqual(['npm', 'npm test', 'npm test --coverage']);
    });

    it('should normalize whitespace', () => {
      const prefixes = getCommandPrefixes('npm   run  build');
      expect(prefixes).toEqual(['npm', 'npm run', 'npm run build']);
    });

    it('should handle single word command', () => {
      const prefixes = getCommandPrefixes('ls');
      expect(prefixes).toEqual(['ls']);
    });

    it('should handle command with quotes', () => {
      // "git commit -m 'msg'" -> ['git', 'git commit', 'git commit -m', "git commit -m 'msg'"]
      // Note: This depends on how we want to handle quoted arguments.
      // For now, treating the whole quoted string as one token is reasonable for prefix generation
      const prefixes = getCommandPrefixes('git commit -m "my message"');
      expect(prefixes).toContain('git commit -m "my message"');
      expect(prefixes).toContain('git commit');
    });

    it('should handle edge case with leading/trailing spaces', () => {
      const prefixes = getCommandPrefixes('  npm   test  ');
      expect(prefixes).toEqual(['npm', 'npm test']);
    });

    it('should return empty array for empty or whitespace-only command', () => {
      expect(getCommandPrefixes('')).toEqual([]);
      expect(getCommandPrefixes('   ')).toEqual([]);
      expect(getCommandPrefixes('\t\n')).toEqual([]);
    });
  });
});
