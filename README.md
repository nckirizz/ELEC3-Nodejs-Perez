# ELEC3-Nodejs-Perez

**Name:** Nick Irish Perez<br>
**Section:** IV-BSIT A<br>
**Course:** ELEC 3 - Node.js<br>
**Instructor:** Carl Gustaf Patrik B. Ferrer

## Activities

### Set 1

| Activity | Description | Folder |
|---|---|---|
| N1 | Node.js project setup with npm: checks the Node and npm versions, creates `package.json`, and runs the project with `npm start`. | [set1/n1-setup](set1/n1-setup) |
| N2 | Command-line calculator split into custom modules (`operations.js`, `formatter.js`) for add, subtract, multiply, divide, and average, with error messages for division by zero and unknown operations. | [set1/n2-calculator](set1/n2-calculator) |
| N3 | Command-line file manager that can create, read, update, delete, and list files. | [set1/n3-file-manager](set1/n3-file-manager) |

### Set 2

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP server on port 8000 with `/`, `/about`, and `/contact` pages and a 404 response for any other URL. | [set2/n4-server](set2/n4-server) |
| N5 | REST-style books API with GET, POST, PUT, and DELETE endpoints that return JSON with the correct status codes. | [set2/n5-api](set2/n5-api) |
| N6 | The books API extended with a logger middleware and a JSON Content-Type middleware, tested with an API testing tool. | [set2/n6-middleware](set2/n6-middleware) |

## How to run

| Activity | Commands |
|---|---|
| N1 | `cd set1/n1-setup`, then `npm install`, then `npm start` |
| N2 | `cd set1/n2-calculator`, then `node index.js add 12 8` (also `subtract`, `multiply`, `divide`, `average`) |
| N3 | `cd set1/n3-file-manager`, then `node index.js create notes.txt "Hello"` (also `read`, `update`, `delete`, `list`) |
| N4 | `cd set2/n4-server`, then `node index.js`, then open http://localhost:8000 |
| N5 | `cd set2/n5-api`, then `node index.js`, then open http://localhost:3000/api/books |
| N6 | `cd set2/n6-middleware`, then `node index.js`, then test the endpoints at http://localhost:3000/api/books |

`node_modules` is not included in the repository. Run `npm install` in `set1/n1-setup` to recreate it.

## Screenshots

### N1 - Project Setup and Package Management
![N1 version check](set1/n1-setup/screenshots/version-check.png)
![N1 package.json](set1/n1-setup/screenshots/package-json.png)
![N1 npm start](set1/n1-setup/screenshots/npm-start.png)

### N2 - Modular Calculator
![N2 output](set1/n2-calculator/screenshots/n2-output.png)

### N3 - File Manager
![N3 create, read, update, delete](set1/n3-file-manager/screenshots/create-read-update-delete.png)
![N3 list](set1/n3-file-manager/screenshots/list.png)

### N4 - Basic HTTP Server
![N4 home](set2/n4-server/screenshots/n4-home.png)
![N4 about](set2/n4-server/screenshots/n4-about.png)
![N4 contact](set2/n4-server/screenshots/n4-contact.png)
![N4 404](set2/n4-server/screenshots/n4-404.png)
![N4 terminal](set2/n4-server/screenshots/n4-terminal.png)

### N5 - REST-style API
![N5 output](set2/n5-api/screenshots/n5-output.png)
![N5 terminal](set2/n5-api/screenshots/n5-terminal.png)

### N6 - Middleware and API Testing
![N6 GET all](set2/n6-middleware/screenshots/n6-get.png)
![N6 GET one](set2/n6-middleware/screenshots/n6-get2.png)
![N6 POST](set2/n6-middleware/screenshots/n6-post.png)
![N6 PUT](set2/n6-middleware/screenshots/n6-put.png)
![N6 DELETE](set2/n6-middleware/screenshots/n6-delete.png)