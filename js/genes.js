/*
 * Gene sequence helpers used by nnt2.html.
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
    function getTopicName(topic) {
        const topics = {
            'cancer': 'سرطان',
            'metabolic': 'متابولیک',
            'neural': 'عصبی',
            'immune': 'ایمنی',
            'custom': 'سفارشی'
        };
        return topics[topic] || 'نامشخص';
    }

    function generateRandomSequence(length) {
        const bases = ['A', 'T', 'C', 'G'];
        let sequence = '';
        for (let i = 0; i < length; i++) {
            sequence += bases[Math.floor(Math.random() * bases.length)];
        }
        return sequence;
    }

    function formatSequence(sequence, lineLength = 50) {
        let formatted = '';
        for (let i = 0; i < sequence.length; i += lineLength) {
            formatted += sequence.substring(i, i + lineLength) + '\n';
        }
        return formatted;
    }

    function calculateGCContent(sequence) {
        const gcCount = (sequence.match(/[GC]/gi) || []).length;
        return ((gcCount / sequence.length) * 100).toFixed(2);
    }

    function calculateMolecularWeight(sequence) {
        const baseWeights = {
            'A': 331.2,
            'T': 322.2,
            'C': 307.2,
            'G': 347.2
        };

        let weight = 0;
        for (let base of sequence) {
            weight += baseWeights[base.toUpperCase()] || 0;
        }

        return (weight / 1000).toFixed(2);
    }

    return {
        getTopicName,
        generateRandomSequence,
        formatSequence,
        calculateGCContent,
        calculateMolecularWeight
    };
});
