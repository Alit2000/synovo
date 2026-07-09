const {
    getTopicName,
    generateRandomSequence,
    formatSequence,
    calculateGCContent,
    calculateMolecularWeight
} = require('../genes');

describe('getTopicName', () => {
    test('maps a known topic to its Farsi name', () => {
        expect(getTopicName('cancer')).toBe('سرطان');
        expect(getTopicName('immune')).toBe('ایمنی');
    });

    test('falls back to "نامشخص" for unknown topics', () => {
        expect(getTopicName('unknown')).toBe('نامشخص');
    });
});

describe('generateRandomSequence', () => {
    test('produces a sequence of the requested length', () => {
        expect(generateRandomSequence(25)).toHaveLength(25);
    });

    test('uses only A/T/C/G characters', () => {
        expect(generateRandomSequence(200)).toMatch(/^[ATCG]*$/);
    });

    test('length zero yields an empty string', () => {
        expect(generateRandomSequence(0)).toBe('');
    });
});

describe('formatSequence', () => {
    test('wraps at the given line length', () => {
        expect(formatSequence('ABCDEF', 3)).toBe('ABC\nDEF\n');
    });

    test('defaults to 50 characters per line', () => {
        const seq = 'A'.repeat(120);
        const lines = formatSequence(seq).trim().split('\n');
        expect(lines).toHaveLength(3);
        expect(lines[0]).toHaveLength(50);
        expect(lines[2]).toHaveLength(20);
    });
});

describe('calculateGCContent (case-insensitive)', () => {
    test('counts lowercase g/c too', () => {
        expect(calculateGCContent('gcgc')).toBe('100.00');
    });

    test('mixed case half G/C', () => {
        expect(calculateGCContent('atGC')).toBe('50.00');
    });
});

describe('calculateMolecularWeight', () => {
    test('sums per-base weights (2 decimals, case-insensitive)', () => {
        // (331.2 + 322.2 + 347.2 + 307.2) / 1000 = 1.3078
        expect(calculateMolecularWeight('atgc')).toBe('1.31');
    });
});
