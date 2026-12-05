// Name: Nick Irish Perez
// Section: IV-BSIT A
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require("http");

const PORT = 8000;

// Wraps some content in a simple HTML page
function makePage(title, body) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${title}</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 16px; }
        nav a { margin-right: 12px; }
    </style>
</head>
<body>
    <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
    </nav>
    <hr>
    ${body}
</body>
</html>`;
}

// Sends a response with the given status code and an HTML Content-Type
function send(res, statusCode, html) {
    res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
}

const server = http.createServer((req, res) => {
    // Use only the path, so "/about?x=1" still matches "/about"
    const path = new URL(req.url, `http://${req.headers.host}`).pathname;

    console.log(`${req.method} ${req.url}`);

    if (path === "/") {
        send(res, 200, makePage("Home", `
    <h1>Welcome to my server!</h1>
    <p><strong>Name:</strong> Nick Irish Perez</p>
    <p><strong>Section:</strong> IV-BSIT A</p>
    <p>This page is served by a Node.js server built with the http module.</p>`));
    } else if (path === "/about") {
        send(res, 200, makePage("About", `
    <h1>About Me</h1>
    <p>I am Nick Irish Perez, a BSIT student from Lingayen, Pangasinan.
    I am interested in programming, and I am learning Python and Node.js.</p>`));
    } else if (path === "/contact") {
        send(res, 200, makePage("Contact", `
    <h1>Contact</h1>
    <p><strong>Email:</strong> nickirishperez08@gmail.com</p>
    <p>Feel free to send me a message.</p>`));
    } else {
        send(res, 404, makePage("404 - Page Not Found", `
    <h1>404</h1>
    <p>Page not found</p>`));
    }
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.log(`Error: port ${PORT} is already in use. Close the other program and try again.`);
    } else {
        console.log(`Server error: ${error.message}`);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});