import path from "path";
import url from "url";

const filePath = path.join("/content", "subfolder", "test.txt");

console.log("File path:", filePath);

// Base name:

const baseName = path.basename(filePath);

console.log("Base name:", baseName);

// Directory name:

const __dirname = path.dirname(filePath);

console.log("Directory name:", __dirname);

// Extension name:

const extName = path.extname(filePath);

console.log("Extension name:", extName);

// Absolute path:

const absolutePath = path.resolve(
  __dirname,
  "content",
  "subfolder",
  "test.txt",
);

console.log("Absolute path:", absolutePath);

// Parse path:

const parsedPath = path.parse(filePath);

console.log("Parsed path:", parsedPath);

const __fileName = url.fileURLToPath(import.meta.url);

const __dirname2 = path.dirname(__fileName);

console.log("Current file name:", __fileName);

console.log("Current directory name:", __dirname2);

// Join path (used as different OSs use different path separators/delimiters):

const joinedPath = path.join(__dirname2, "content", "subfolder", "test.txt");

console.log("Joined path:", joinedPath);

// Resolve path (resolves to absolute path):

const resolvedPath = path.resolve(
  __dirname2,
  "content",
  "subfolder",
  "test.txt",
);

console.log("Resolved path:", resolvedPath);
