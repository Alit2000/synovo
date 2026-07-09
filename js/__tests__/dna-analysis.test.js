const {
    calculateGCContent,
    calculateMeltingTemp,
    calculateMolecularWeight,
    calculateNucleotideComposition,
    findRestrictionSites,
    findOpenReadingFrames,
    calculateSequenceComplexity,
    visualizeSequence
} = require('../dna-analysis');

describe('calculateGCContent', () => {
    test('all G/C is 100%', () => {
        expect(calculateGCContent('GCGC')).toBe('100.00');
    });

    test('no G/C is 0%', () => {
        expect(calculateGCContent('ATAT')).toBe('0.00');
    });

    test('half G/C is 50%', () => {
        expect(calculateGCContent('ATGC')).toBe('50.00');
    });

    test('is case sensitive (only counts uppercase G/C)', () => {
        expect(calculateGCContent('gcgc')).toBe('0.00');
    });
});

describe('calculateMeltingTemp', () => {
    test('matches the Wallace-style formula', () => {
        // 64.9 + 0.41*50 - 500/8 = 22.9
        expect(calculateMeltingTemp('ATGCATGC')).toBe('22.9');
    });
});

describe('calculateMolecularWeight', () => {
    test('sums per-base weights in kDa', () => {
        // (331 + 322 + 347 + 307) / 1000 = 1.307
        expect(calculateMolecularWeight('ATGC')).toBe('1.3');
    });

    test('ignores unknown characters', () => {
        expect(calculateMolecularWeight('NNNN')).toBe('0.0');
    });
});

describe('calculateNucleotideComposition', () => {
    test('reports percentages for present bases only', () => {
        expect(calculateNucleotideComposition('AATT')).toBe('A: 50.0%, T: 50.0%');
    });

    test('covers all four bases', () => {
        expect(calculateNucleotideComposition('ATGC')).toBe(
            'A: 25.0%, T: 25.0%, G: 25.0%, C: 25.0%'
        );
    });
});

describe('findRestrictionSites', () => {
    test('finds a single EcoRI site with 1-based position', () => {
        const sites = findRestrictionSites('AAGAATTCAA');
        expect(sites).toEqual([
            { enzyme: 'EcoRI', pattern: 'GAATTC', position: 3 }
        ]);
    });

    test('finds multiple occurrences of the same enzyme', () => {
        const sites = findRestrictionSites('GAATTCGAATTC');
        expect(sites.map(s => s.position)).toEqual([1, 7]);
    });

    test('returns empty array when no sites present', () => {
        expect(findRestrictionSites('AAAAAA')).toEqual([]);
    });
});

describe('findOpenReadingFrames', () => {
    test('detects an ORF at least 30 bases long', () => {
        const seq = 'ATG' + 'AAA'.repeat(9) + 'TAA';
        const orfs = findOpenReadingFrames(seq);
        expect(orfs).toHaveLength(1);
        expect(orfs[0]).toMatchObject({ frame: 1, start: 1, end: 33, length: 33 });
    });

    test('ignores ORFs shorter than 30 bases', () => {
        const seq = 'ATGAAATAA';
        expect(findOpenReadingFrames(seq)).toEqual([]);
    });

    test('returns empty array when there is no start codon', () => {
        expect(findOpenReadingFrames('AAATTTGGGCCC')).toEqual([]);
    });
});

describe('calculateSequenceComplexity', () => {
    test('low complexity for a repetitive sequence (English)', () => {
        expect(calculateSequenceComplexity('AAAAAA', 'en')).toBe('Low');
    });

    test('respects the Farsi language argument', () => {
        expect(calculateSequenceComplexity('AAAAAA', 'fa')).toBe('پایین');
    });

    test('very high complexity for a diverse sequence', () => {
        expect(calculateSequenceComplexity('ATGCATCGTAGCT', 'en')).toBe('Very High');
    });

    test('high complexity', () => {
        expect(calculateSequenceComplexity('GATCGTACGATCG', 'en')).toBe('High');
    });

    test('medium complexity', () => {
        expect(calculateSequenceComplexity('ACGTGACTGACTGATCGATCG', 'en')).toBe('Medium');
    });

    test('defaults to English when no language is available', () => {
        expect(calculateSequenceComplexity('AAAAAA')).toBe('Low');
    });
});

describe('visualizeSequence', () => {
    test('wraps each base in a span with an uppercase class', () => {
        expect(visualizeSequence('ag')).toBe(
            '<span class="nucleotide A">A</span><span class="nucleotide G">G</span>'
        );
    });

    test('empty sequence produces empty string', () => {
        expect(visualizeSequence('')).toBe('');
    });
});
