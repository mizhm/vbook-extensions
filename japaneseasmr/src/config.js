let BASE_URL = "https://japaneseasmr.com";
try {
    if (DOMAIN) {
        BASE_URL = DOMAIN.replace(/\/+$/, "");
    }
} catch (error) {
}
// The media CDN rejects requests without the site Referer.
let MEDIA_HEADERS = { "Referer": BASE_URL + "/" };

// WordPress post URLs end with "/"; the app strips it.
function normalizeUrl(url) {
    if (url.indexOf("//") === 0) url = "https:" + url;
    if (url.charAt(0) === "/") url = BASE_URL + url;
    url = url.replace(/^(?:https?:\/\/)?[^\/?#]+/i, BASE_URL);
    return /\/$/.test(url) ? url : url + "/";
}
