import crypto from "crypto";

// Create a hash:

const hash = crypto.createHash("sha256");
hash.update("Hello, World!");
const digest = hash.digest("hex");
console.log("Hash:", digest);

crypto.randomBytes(16, (err, buffer) => {
  if (err) throw err;

  console.log("Random bytes:", buffer.toString("hex"));
});

// Create a cipheriv:

const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key, iv);

let encrypted = cipher.update("Hello, World!", "utf8", "hex");
encrypted += cipher.final("hex");

console.log("Encrypted:", encrypted);

// Create a decipheriv:

const decipher = crypto.createDecipheriv(algorithm, key, iv);

let decrypted = decipher.update(encrypted, "hex", "utf8");
decrypted += decipher.final("utf8");

console.log("Decrypted:", decrypted);
