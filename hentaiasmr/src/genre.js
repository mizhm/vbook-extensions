load('config.js');
function execute() {
    let genres = [
        { title: "乙女 / Otome", input: "/category/otome", script: "search.js" },
        { title: "English", input: "/category/english", script: "search.js" },
        { title: "中文", input: "/category/chinese", script: "search.js" }
    ];
    let response = fetch(BASE_URL + "/tags");
    if (!response.ok) return Response.success(genres);
    // A tag can sit under several letters.
    let seen = {};
    response.html().select("a.nt-pill").forEach(function (a) {
        let href = a.attr("href");
        if (seen[href]) return;
        seen[href] = true;
        genres.push({ title: a.select(".nt-name").text(), input: href, script: "search.js" });
    });
    return Response.success(genres);
}
