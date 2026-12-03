// Name: Nick Irish Perez
// Section: IV-BSIT A
// Activity: N3 - File Manager with fs and path 
// Date: November 29, 2026


const fs = require("fs");
const path = require("path");

// Folder where all text files will be stored
const filesFolder = path.join(__dirname, "files");

// Create the files folder if it doesn't exist
if (!fs.existsSync(filesFolder)) {
    fs.mkdirSync(filesFolder);
}

// Get command and arguments from the terminal
const command = process.argv[2];
const fileName = process.argv[3];

// Build the file path using path.join()
const filePath = path.join(filesFolder, fileName || "");

// CREATE
if (command === "create") {
    const content = process.argv.slice(4).join(" ");

    if (!fileName || !content) {
        console.log('Usage: node index.js create <filename> "content"');
    } else if (path.basename(fileName) !== fileName) {
        console.log("Error: Invalid file name.");
    } else {
        fs.writeFileSync(filePath, content);
        console.log(`File created: ${fileName}`);
    }
}

// READ
else if (command === "read") {
    if (!fileName) {
        console.log("Please provide a file name.");
    } else if (path.basename(fileName) !== fileName) {
        console.log("Error: Invalid file name.");
    } else if (!fs.existsSync(filePath)) {
        console.log(`Error: File ${fileName} does not exist.`);
    } else {
        const content = fs.readFileSync(filePath, "utf8");
        console.log(`Contents of ${fileName}:`);
        console.log(content);
    }
}

// UPDATE (append text)
else if (command === "update") {
    const content = process.argv.slice(4).join(" ");

    if (!fileName || !content) {
        console.log('Usage: node index.js update <filename> "new content"');
    } else if (path.basename(fileName) !== fileName) {
        console.log("Error: Invalid file name.");
    } else if (!fs.existsSync(filePath)) {
        console.log(`Error: File ${fileName} does not exist.`);
    } else {
        fs.appendFileSync(filePath, "\n" + content);
        console.log(`File updated: ${fileName}`);
    }
}

// DELETE
else if (command === "delete") {
    if (!fileName) {
        console.log("Please provide a file name.");
    } else if (path.basename(fileName) !== fileName) {
        console.log("Error: Invalid file name.");
    } else if (!fs.existsSync(filePath)) {
        console.log(`Error: File ${fileName} does not exist.`);
    } else {
        fs.unlinkSync(filePath);
        console.log(`File deleted: ${fileName}`);
    }
}

// LIST
else if (command === "list") {
    const fileList = fs.readdirSync(filesFolder);

    if (fileList.length === 0) {
        console.log("The files folder is empty.");
    } else {
        console.log("Files in the files folder:\n");

        fileList.forEach((file) => {
            const fullPath = path.join(filesFolder, file);

            if (fs.statSync(fullPath).isFile()) {
                const content = fs.readFileSync(fullPath, "utf8");

                console.log(`Full path: ${fullPath}`);
                console.log(`File name: ${path.basename(fullPath)}`);
                console.log(`Extension: ${path.extname(fullPath)}`);
                console.log(`Contents: ${content}`);
                console.log("------------------------------");
            }
        });
    }
}

// UNKNOWN COMMAND
else {
    console.log("Unknown command.");
    console.log("Available commands: create, read, update, delete, list");
}
