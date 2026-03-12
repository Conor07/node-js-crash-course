// argv (argument vector) is an array containing the command line arguments passed when the Node.js process was launched. The first element will be process.execPath. The second element will be the path to the JavaScript file being executed. The remaining elements will be any additional command line arguments.

console.log("Command line arguments:", process.argv);

// env (environment variables) is an object containing the user environment. It is a property of the process object.

console.log("Environment variables:", process.env);

// cwd() (current working directory) returns the current working directory of the Node.js process.

console.log("Current working directory:", process.cwd());

// pid (process ID) is a property of the process object that returns the PID of the current process.

console.log("Process ID:", process.pid);

// title is a property of the process object that gets or sets the title of the process.

console.log("Process title:", process.title);

//memoryUsage() method returns an object describing the memory usage of the Node.js process.

console.log("Memory usage:", process.memoryUsage());

// uptime() method returns the number of seconds the current Node.js process has been running.

console.log("Process uptime (seconds):", process.uptime());

// on() method is used to register a callback function that will be called when a specific event occurs. The 'exit' event is emitted when the process is about to exit.

process.on("exit", (code) => {
  console.log(`Process exiting with code: ${code}`);
});

// exit() method instructs Node.js to terminate the process synchronously with an optional exit code.

process.exit(0); // Exit with success code

console.log("This will not be printed because the process has exited.");
