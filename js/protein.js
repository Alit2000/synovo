/*
 * Protein helpers used by protein.html.
 *
 * Pure functions extracted from the page for reuse and unit testing. Works in
 * the browser (attaches helpers to the global object) and in Node/CommonJS.
 */
(function (root, factory) {
    const api = factory();
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
    for (const key of Object.keys(api)) {
        root[key] = api[key];
    }
})(typeof self !== 'undefined' ? self : this, function () {
    function calculateMolecularWeight(sequence) {
        const avgResidueWeight = 110; // average weight per amino acid residue
        return Math.round(sequence.length * avgResidueWeight / 1000) + ' kDa';
    }

    return {
        calculateMolecularWeight
    };
});
