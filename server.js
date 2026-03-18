import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import posts from "./routes/posts.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/error.js";
import notFound from "./middleware/notFound.js";

const app = express();

const PORT = process.env.PORT || 8000;

// Get the directory name:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// bodyParserMiddleware:
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logger middleware
app.use(logger);

// Setup static folder:
app.use(express.static(path.join(__dirname, "public")));

// Routes:
app.use("/api/posts", posts);

// Not found middleware:
app.use(notFound);

// Error middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
