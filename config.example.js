// Runtime configuration example.
//
// Copy this file to `config.js` (which is gitignored) and fill in your own values,
// then load it BEFORE the page's inline scripts, e.g. add to the <head> of the page:
//
//     <script src="config.js"></script>
//
// IMPORTANT: anything referenced here is shipped to the browser and is therefore
// PUBLIC. Never put a truly secret key (one that can incur cost or grant write
// access) directly in the browser.
//
//  - ncbiApiKey:      OPTIONAL. NCBI E-utilities work without a key (at a lower
//                     rate limit). A key only raises the rate limit, so exposing a
//                     personal one in the browser is discouraged.
//  - deepseekProxyUrl: URL of a BACKEND proxy you control that injects the DeepSeek
//                     secret server-side. The DeepSeek API key must NEVER live in
//                     client-side code.
window.SYNOVO_CONFIG = {
    ncbiApiKey: '',
    deepseekProxyUrl: ''
};
