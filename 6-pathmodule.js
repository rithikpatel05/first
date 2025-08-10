const path = require('path');
const filePath = path.join("folder", "subfolder", "file.txt");
console.log(filePath); 
// Windows: folder\subfolder\file.txt



const filesPath = "/users/rithik/documents/file.txt";

console.log(path.basename(filesPath)); // file.txt
console.log(path.dirname(filesPath));  // /users/rithik/documents
console.log(path.extname(filesPath));  // .txt
