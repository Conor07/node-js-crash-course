import { EventEmitter } from "events";

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

eventEmitter.emit("greet", "Alice");

eventEmitter.emit("greet", "Bob");

eventEmitter.on("farewell", (name) => {
  console.log(`Goodbye, ${name}!`);
});

eventEmitter.emit("farewell", "Alice");

eventEmitter.emit("farewell", "Bob");

// Error event:

eventEmitter.on("error", (err) => {
  console.error("An error occurred:", err);
});

eventEmitter.emit("error", new Error("Something went wrong!"));
