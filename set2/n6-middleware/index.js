// Name: Nick Irish Perez
// Section: IV-BSIT A
// Activity: N6 - Middleware and API Testing
// Date: December 5, 2026

const http = require("http");

const PORT = 3000;

// The data lives in an array (no database needed)
let books = [
    { id: 1, title: "Noli Me Tangere", author: "Jose Rizal", year: 1887 },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
    { id: 3, title: "Clean Code", author: "Robert C. Martin", year: 2008 }
];
let nextId = 4;

// ---------------------------------------------------------------
// MIDDLEWARE
// A middleware is a function that receives (req, res, next).
// It does its work, then calls next() so the request continues.
// ---------------------------------------------------------------

// Middleware 1: logs the method, URL, and date/time of every request
function logger(req, res, next) {
    const time = new Date().toLocaleString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next();
}

// Middleware 2: sets the Content-Type header for every response,
// so the route handlers do not have to repeat it
function jsonHeader(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Runs the middleware one by one, in order. When the last one calls next(),
// the request goes to the final handler (the routes).
function runMiddleware(middlewares, req, res, finalHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const current = middlewares[index];
            index++;
            current(req, res, next);
        } else {
            finalHandler(req, res);
        }
    }

    next();
}

// ---------------------------------------------------------------
// HELPER FUNCTIONS
// ---------------------------------------------------------------

// Sends a JSON response. The Content-Type is already set by the jsonHeader middleware.
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

// Reads the request body as text
function readBody(req) {
    return new Promise((resolve) => {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => resolve(body));
    });
}

// Reads the request body and turns it into an object.
// Sends a 400 error and returns null if the body is not a valid JSON object.
async function getJsonBody(req, res) {
    const text = await readBody(req);
    try {
        const data = JSON.parse(text);
        if (typeof data !== "object" || data === null || Array.isArray(data)) {
            throw new Error("Not an object");
        }
        return data;
    } catch (error) {
        sendJson(res, 400, { message: "Invalid JSON body." });
        return null;
    }
}

// Checks the book fields. When partial is true (PUT), only the fields that were sent are checked.
// Returns an error message, or null if everything is fine.
function validateBook(data, partial) {
    if (!partial || data.title !== undefined) {
        if (typeof data.title !== "string" || data.title.trim() === "") {
            return "title is required and must be a non-empty string.";
        }
    }
    if (!partial || data.author !== undefined) {
        if (typeof data.author !== "string" || data.author.trim() === "") {
            return "author is required and must be a non-empty string.";
        }
    }
    if (!partial || data.year !== undefined) {
        if (!Number.isInteger(data.year)) {
            return "year is required and must be a whole number.";
        }
    }
    return null;
}

function findBook(idText) {
    const id = Number(idText);
    return books.find((book) => book.id === id);
}

// ---------------------------------------------------------------
// ROUTES (the final handler, runs after the middleware)
// ---------------------------------------------------------------

async function handleRequest(req, res) {
    const path = new URL(req.url, `http://${req.headers.host}`).pathname;
    const method = req.method;

    const listMatch = path.match(/^\/api\/books\/?$/);
    const itemMatch = path.match(/^\/api\/books\/([^/]+)\/?$/);

    if (listMatch) {
        // ----- /api/books -----
        if (method === "GET") {
            sendJson(res, 200, books);
        } else if (method === "POST") {
            const data = await getJsonBody(req, res);
            if (data === null) return;

            const error = validateBook(data, false);
            if (error) {
                sendJson(res, 400, { message: error });
                return;
            }

            const newBook = {
                id: nextId++,
                title: data.title.trim(),
                author: data.author.trim(),
                year: data.year
            };
            books.push(newBook);
            sendJson(res, 201, newBook);
        } else {
            res.setHeader("Allow", "GET, POST");
            sendJson(res, 405, { message: `${method} is not allowed on /api/books.` });
        }
    } else if (itemMatch) {
        // ----- /api/books/:id -----
        const idText = itemMatch[1];
        const book = findBook(idText);

        if (method !== "GET" && method !== "PUT" && method !== "DELETE") {
            res.setHeader("Allow", "GET, PUT, DELETE");
            sendJson(res, 405, { message: `${method} is not allowed on /api/books/:id.` });
        } else if (!book) {
            sendJson(res, 404, { message: `Book with id ${idText} was not found.` });
        } else if (method === "GET") {
            sendJson(res, 200, book);
        } else if (method === "PUT") {
            const data = await getJsonBody(req, res);
            if (data === null) return;

            const error = validateBook(data, true);
            if (error) {
                sendJson(res, 400, { message: error });
                return;
            }

            if (data.title !== undefined) book.title = data.title.trim();
            if (data.author !== undefined) book.author = data.author.trim();
            if (data.year !== undefined) book.year = data.year;
            sendJson(res, 200, book);
        } else if (method === "DELETE") {
            books = books.filter((item) => item.id !== book.id);
            sendJson(res, 200, { message: "Book deleted.", book });
        }
    } else {
        sendJson(res, 404, { message: "Route not found." });
    }
}

// ---------------------------------------------------------------
// SERVER: every request goes through the middleware first, then the routes
// ---------------------------------------------------------------

const server = http.createServer((req, res) => {
    runMiddleware([logger, jsonHeader], req, res, handleRequest);
});

server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
        console.log(`Error: port ${PORT} is already in use. Close the other program and try again.`);
    } else {
        console.log(`Server error: ${error.message}`);
    }
});

server.listen(PORT, () => {
    console.log(`API is running at http://localhost:${PORT}/api/books`);
});