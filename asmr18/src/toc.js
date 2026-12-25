load('config.js');
// Each tab's player script is a p,a,c,k,e,d-packed hls.js loader; unpack it to read the m3u8 URL.
function unpack(script) {
    let m = script.match(/\}\('((?:[^'\\]|\\.)*)',\d+,\d+,'([^']*)'\.split\('\|'\)/);
    if (!m) return "";
    let words = m[2].split("|");
    return m[1].replace(/\b\w+\b/g, function (w) {
        return words[parseInt(w, 36)] || w;
    });
}

function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();

    let tabs = doc.select(".tab_content");
    let marks = doc.select("#chapter a[data-value]");
    let tracks = [];
    tabs.forEach(function (tab) {
        let src = unpack(tab.select("script").html()).match(/https?:\/\/[^'\\]+\.m3u8/);
        if (!src) return;
        // Posts with a chapter table have a single file. The app's audio player clips a URL ending in
        // "#ms=<start>,<end>" (undocumented, seen in vBook 1.4.3; empty end = to the end).
        if (tabs.size() === 1 && marks.size() > 1) {
            for (let i = 0; i < marks.size(); i++) {
                let time = marks.get(i).select("span").text();
                let end = i + 1 < marks.size() ? parseInt(marks.get(i + 1).attr("data-value")) * 1000 : "";
                tracks.push({
                    name: marks.get(i).text().replace(time, "").trim(),
                    url: src[0] + "#ms=" + parseInt(marks.get(i).attr("data-value")) * 1000 + "," + end,
                    description: time,
                    lock: false,
                    pay: false
                });
            }
            return;
        }
        let label = doc.select("label[for=" + tab.attr("id").replace("_content", "") + "]").text();
        tracks.push({ name: label || "Track " + (tracks.length + 1), url: src[0], description: "", lock: false, pay: false });
    });

    if (tracks.length === 0) return Response.error("Không tìm thấy audio");
    return Response.success(tracks);
}
