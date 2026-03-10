import { createServer } from "http";

const PORT = process.env.PORT || 5000;

const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Jane Doe" },
  { id: 3, name: "Jim Doe" },
];

const server = createServer((req, res) => {
  if (req.url === "/api/users" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");

    res.write(JSON.stringify(users));

    res.end();
  } else if (req.url.match(/\/api\/users\/\d+/) && req.method === "GET") {
    const id = parseInt(req.url.split("/")[3]);

    const user = users.find((u) => u.id === id);

    res.setHeader("Content-Type", "application/json");

    if (user) {
      res.write(JSON.stringify(user));

      res.end();
    } else {
      res.statusCode = 404;

      res.write("User not found");
    }

    res.end();
  } else {
    res.setHeader("Content-Type", "text/plain");

    res.statusCode = 404;

    res.write("Not Found");

    res.end();
  }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
