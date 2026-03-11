import { createServer } from "http";

const PORT = process.env.PORT || 5000;

const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "Jim Doe" },
];

// Logger middleware:
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);

  next();
};

// JSON middleware:
const jsonMiddleware = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");

  next();
};

// Route handler for GET /api/users:
const getUsersHandler = (req, res) => {
  res.write(JSON.stringify(users));

  res.end();
};

// Route handler for GET /api/users/:id:
const getUserByIdHandler = (req, res) => {
  const id = parseInt(req.url.split("/")[3]);

  const user = users.find((u) => u.id === id);

  if (user) {
    res.write(JSON.stringify(user));
  } else {
    res.statusCode = 404;

    res.write("User not found");
  }

  res.end();
};

// Not Found handler:
const notFoundHandler = (req, res) => {
  res.setHeader("Content-Type", "text/plain");

  res.statusCode = 404;

  res.write("Not Found");

  res.end();
};

// Route handler for POST /api/users:
const createUserHandler = (req, res) => {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    const { name } = JSON.parse(body);

    const newUser = {
      id: users.length + 1,
      name,
    };

    users.push(newUser);

    res.statusCode = 201;

    res.write(JSON.stringify(newUser));

    res.end();
  });
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      if (req.url === "/api/users" && req.method === "GET") {
        getUsersHandler(req, res);
      } else if (req.url.match(/\/api\/users\/\d+/) && req.method === "GET") {
        getUserByIdHandler(req, res);
      } else if (req.url === "/api/users" && req.method === "POST") {
        createUserHandler(req, res);
      } else {
        notFoundHandler(req, res);
      }
    });
  });
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
