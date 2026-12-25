load('config.js');
// One <video> per file: new posts have a single HLS stream, older ones mp3/m4a sources.
// A single file with a chapter table becomes one track per chapter: the app's audio player
// clips a URL ending in "#ms=<start>,<end>" (undocumented, seen in vBook 1.4.3; empty end = to the end).
function execute(url) {
    url = normalizeUrl(url);
    let response = fetch(url);
    if (!response.ok) return Response.error("HTTP " + response.status);
    let doc = response.html();

    let videos = doc.select("#cleanp_audio video");
    let marks = doc.select("#plyr-chapter-playlist a[data-track-title]");
    let times = doc.select("#plyr-chapter-playlist td.start_time a");
    let tracks = [];
    for (let i = 0; i < videos.size(); i++) {
        let v = videos.get(i);
        let src = v.select("source").attr("src");
        if (!src) continue;
        if (videos.size() === 1 && marks.size() > 1) {
            for (let j = 0; j < marks.size(); j++) {
                let end = j + 1 < marks.size() ? parseInt(marks.get(j + 1).attr("data-value")) * 1000 : "";
                tracks.push({
                    name: marks.get(j).attr("data-track-title"),
                    url: src + "#ms=" + parseInt(marks.get(j).attr("data-value")) * 1000 + "," + end,
                    description: times.get(j).text(),
                    lock: false,
                    pay: false
                });
            }
            continue;
        }
        tracks.push({ name: v.attr("title") || "Track " + (i + 1), url: src, description: "", lock: false, pay: false });
    }

    if (tracks.length === 0) return Response.error("Không tìm thấy audio");
    return Response.success(tracks);
}
