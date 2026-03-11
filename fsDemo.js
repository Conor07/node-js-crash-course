import fs from "fs";

// Read file asynchronously:
fs.readFile("./test.txt", "utf8", (err, data) => {
  if (err) throw err;

  console.log("File contents (async):", data);
});

// Read file synchronously:

const data = fs.readFileSync("./test.txt", "utf8");

console.log("File contents (sync):", data);

// Read file promise version:
fs.promises
  .readFile("./test.txt", "utf8")
  .then((data) => {
    console.log("File contents (promise):", data);
  })
  .catch((err) => {
    console.error(err);
  });

//   Read file async/await version:
const readFile = async () => {
  try {
    const data = await fs.promises.readFile("./test.txt", "utf8");

    console.log("File contents (async/await):", data);
  } catch (err) {
    console.error(err);
  }
};

readFile();

// Write file async/await version:
const writeFile = async () => {
  try {
    await fs.promises.writeFile("./test.txt", "Hello, World!", "utf8");

    console.log("File written (async/await):", "Hello, World!");
  } catch (err) {
    console.error(err);
  }
};

// writeFile();

// Append to file async/await version:
const appendFile = async () => {
  try {
    await fs.promises.appendFile("./test.txt", "\nAppended text!", "utf8");

    console.log("File appended (async/await):", "Appended text!");
  } catch (err) {
    console.error(err);
  }
};

// appendFile();
