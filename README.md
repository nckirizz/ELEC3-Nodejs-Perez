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

## How to run

| Activity | Commands |
|---|---|
| N1 | `cd set1/n1-setup`, then `npm install`, then `npm start` |
| N2 | `cd set1/n2-calculator`, then `node index.js add 12 8` (also `subtract`, `multiply`, `divide`, `average`) |
| N3 | `cd set1/n3-file-manager`, then `node index.js create notes.txt "Hello"` (also `read`, `update`, `delete`, `list`) |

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