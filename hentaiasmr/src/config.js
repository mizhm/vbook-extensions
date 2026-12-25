let BASE_URL = "https://hentaiasmr.moe";
try {
    if (DOMAIN) {
        BASE_URL = DOMAIN.replace(/\/+$/, "");
    }
} catch (error) {
}
// The media CDNs return 403 without the site Referer.
// The CDN also 403s the app's default okhttp/Dalvik User-Agent, so send a player one.
let MEDIA_HEADERS = { "Referer": BASE_URL + "/", "User-Agent": "ExoPlayerLib/2.19.1" };

function normalizeUrl(url) {
    if (url.indexOf("//") === 0) url = "https:" + url;
    if (url.charAt(0) === "/") url = BASE_URL + url;
    return url.replace(/^(?:https?:\/\/)?[^\/?#]+/i, BASE_URL);
}
