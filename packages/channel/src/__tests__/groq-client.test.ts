// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2025-2026 nirholas (nichxbt)

import { describe, expect, it } from 'vitest';
import { stripHtml } from '../groq-client.js';

describe('stripHtml', () => {
    it('removes ordinary tags and keeps the text', () => {
        expect(stripHtml('<b>Strong</b> launch, <i>steady</i> buys')).toBe('Strong launch, steady buys');
    });

    it('never reassembles a tag from nested fragments', () => {
        expect(stripHtml('<scr<script>ipt>alert(1)</scr</script>ipt>')).not.toMatch(/<|>/);
        expect(stripHtml('<<script>script>x')).not.toContain('<script');
    });

    it('drops a stray angle bracket that is not part of a tag', () => {
        expect(stripHtml('Volume up 3x > yesterday')).toBe('Volume up 3x  yesterday');
        expect(stripHtml('fee < 1%')).toBe('fee  1%');
    });
});
