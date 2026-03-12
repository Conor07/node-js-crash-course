import express from "express";

const router = express.Router();

let posts = [
  { id: 1, title: "Post 1", content: "This is the first post." },
  { id: 2, title: "Post 2", content: "This is the second post." },
  { id: 3, title: "Post 3", content: "This is the third post." },
];

// Get all posts:
router.get("/", (req, res) => {
  const limit = parseInt(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(posts.slice(0, limit));
  } else {
    res.status(200).json(posts);
  }
});

// Get single post:
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res
      .status(404)
      .json({ msg: `A post with the id of ${id} was not found` });
  }

  res.status(200).json(post);
});

export default router;
