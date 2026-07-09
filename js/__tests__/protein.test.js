const { calculateMolecularWeight } = require('../protein');

describe('calculateMolecularWeight', () => {
    test('estimates weight from residue count in kDa', () => {
        // round(100 * 110 / 1000) = 11
        expect(calculateMolecularWeight('A'.repeat(100))).toBe('11 kDa');
    });

    test('empty sequence is 0 kDa', () => {
        expect(calculateMolecularWeight('')).toBe('0 kDa');
    });

    test('rounds to the nearest kDa', () => {
        // round(50 * 110 / 1000) = round(5.5) = 6
        expect(calculateMolecularWeight('A'.repeat(50))).toBe('6 kDa');
    });
});
