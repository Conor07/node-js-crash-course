import url from "url";

const urlString = "https://www.google.com/search?q=test+search";

// URL object:

const urlObj = new URL(urlString);

console.log("URL object:", urlObj);

// Format:
console.log("Formatted URL:", url.format(urlObj));

console.log(import.meta.url);

// File url to path:

const filePath = url.fileURLToPath(import.meta.url);

console.log("File path:", filePath);

const params = new URLSearchParams(urlObj.search);

console.log("Search parameters:", params);

console.log(urlObj.searchParams.get("q"));

params.append("newParam", "newValue");

console.log("Updated search parameters:", params);

params.delete("q");

console.log("Search parameters after deletion:", params);

console.log("Updated URL:", url.format(urlObj));
