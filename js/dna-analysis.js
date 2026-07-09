/*
 * DNA sequence analysis helpers used by index3.html.
 *
 * These are pure functions extracted from the page so they can be unit tested
 * and reused. The module works both in the browser (attaching helpers to the
 * global object) and in Node/CommonJS (via module.exports).
 */
(function (root, factory) {
    const api = factory();
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
    // Expose each helper as a global so existing inline page code keeps working.
    for (const key of Object.keys(api)) {
        root[key] = api[key];
    }
})(typeof self !== 'undefined' ? self : this, function () {
    function calculateGCContent(sequence) {
        const gc = (sequence.match(/[GC]/g) || []).length;
        return ((gc / sequence.length) * 100).toFixed(2);
    }

    function calculateMeltingTemp(sequence) {
        const gcContent = parseFloat(calculateGCContent(sequence));
        return (64.9 + (0.41 * gcContent) - (500 / sequence.length)).toFixed(1);
    }

    function calculateMolecularWeight(sequence) {
        const baseWeights = { 'A': 331, 'T': 322, 'G': 347, 'C': 307 };
        let weight = 0;
        for (let base of sequence) {
            weight += baseWeights[base] || 0;
        }
        return (weight / 1000).toFixed(1);
    }

    function calculateNucleotideComposition(sequence) {
        const counts = { 'A': 0, 'T': 0, 'G': 0, 'C': 0 };
        for (let base of sequence) {
            if (counts.hasOwnProperty(base)) counts[base]++;
        }

        return Object.entries(counts)
            .filter(([_, count]) => count > 0)
            .map(([base, count]) => `${base}: ${((count / sequence.length) * 100).toFixed(1)}%`)
            .join(', ');
    }

    function findRestrictionSites(sequence) {
        const restrictionEnzymes = {
            'EcoRI': 'GAATTC',
            'BamHI': 'GGATCC',
            'HindIII': 'AAGCTT',
            'XhoI': 'CTCGAG',
            'NotI': 'GCGGCCGC'
        };

        const sites = [];

        for (const [enzyme, pattern] of Object.entries(restrictionEnzymes)) {
            let position = -1;
            while ((position = sequence.indexOf(pattern, position + 1)) !== -1) {
                sites.push({
                    enzyme: enzyme,
                    pattern: pattern,
                    position: position + 1
                });
            }
        }

        return sites;
    }

    function findOpenReadingFrames(sequence) {
        const startCodon = 'ATG';
        const stopCodons = ['TAA', 'TAG', 'TGA'];
        const orfs = [];

        for (let frame = 0; frame < 3; frame++) {
            let inOrf = false;
            let startPos = -1;

            for (let i = frame; i < sequence.length - 2; i += 3) {
                const codon = sequence.substring(i, i + 3);

                if (!inOrf && codon === startCodon) {
                    inOrf = true;
                    startPos = i;
                } else if (inOrf && stopCodons.includes(codon)) {
                    const endPos = i + 2;
                    const length = endPos - startPos + 1;

                    if (length >= 30) {
                        orfs.push({
                            frame: frame + 1,
                            start: startPos + 1,
                            end: endPos + 1,
                            length: length
                        });
                    }

                    inOrf = false;
                }
            }
        }

        return orfs.sort((a, b) => b.length - a.length);
    }

    function currentLang(language) {
        if (language) return language;
        return (typeof currentLanguage !== 'undefined') ? currentLanguage : 'en';
    }

    function calculateSequenceComplexity(sequence, language) {
        const lang = currentLang(language);
        const k = 3;
        const kmers = new Set();

        for (let i = 0; i <= sequence.length - k; i++) {
            kmers.add(sequence.substring(i, i + k));
        }

        const maxPossibleKmers = Math.min(Math.pow(4, k), sequence.length - k + 1);
        const complexity = (kmers.size / maxPossibleKmers) * 100;

        if (complexity > 80) return lang === 'fa' ? 'بسیار بالا' : 'Very High';
        if (complexity > 60) return lang === 'fa' ? 'بالا' : 'High';
        if (complexity > 40) return lang === 'fa' ? 'متوسط' : 'Medium';
        return lang === 'fa' ? 'پایین' : 'Low';
    }

    function visualizeSequence(sequence) {
        let html = '';
        for (let base of sequence) {
            const upperBase = base.toUpperCase();
            html += `<span class="nucleotide ${upperBase}">${upperBase}</span>`;
        }
        return html;
    }

    return {
        calculateGCContent,
        calculateMeltingTemp,
        calculateMolecularWeight,
        calculateNucleotideComposition,
        findRestrictionSites,
        findOpenReadingFrames,
        calculateSequenceComplexity,
        visualizeSequence
    };
});
