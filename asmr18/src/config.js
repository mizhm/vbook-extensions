let BASE_URL = "https://asmr18.fans";
try {
    if (DOMAIN) {
        BASE_URL = DOMAIN.replace(/\/+$/, "");
    }
} catch (error) {
}

// WordPress post URLs end with "/"; the app strips it.
function normalizeUrl(url) {
    if (url.indexOf("//") === 0) url = "https:" + url;
    if (url.charAt(0) === "/") url = BASE_URL + url;
    url = url.replace(/^(?:https?:\/\/)?[^\/?#]+/i, BASE_URL);
    return /\/$/.test(url) ? url : url + "/";
}
