let posts = [
  { id: 1, title: "Post 1", content: "This is the first post." },
  { id: 2, title: "Post 2", content: "This is the second post." },
  { id: 3, title: "Post 3", content: "This is the third post." },
];

// Get all posts:
// GET /api/posts
export const getPosts = (req, res, next) => {
  const limit = parseInt(req.query.limit);

  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(posts.slice(0, limit));
  } else {
    res.status(200).json(posts);
  }
};

// Get single post:
// GET /api/posts/:id
export const getPost = (req, res, next) => {
  const id = parseInt(req.params.id);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    const error = new Error(`A post with the id of ${id} was not found`);

    error.status = 404;

    return next(error);
  }

  res.status(200).json(post);
};

// Create a new post:
// POST /api/posts
export const createPost = (req, res, next) => {
  console.log("req.body: ", req.body);

  const newPost = {
    id: posts.length,
    title: req.body.title ?? null,
    content: req.body.content ?? null,
  };

  if (!newPost.title || !newPost.content) {
    const error = new Error("Please provide a title and content");

    error.status = 400;

    return next(error);
  } else {
    posts.push(newPost);
  }

  res.status(201).json(posts);
};

// Update a post:
// PUT /api/posts/:id

export const updatePost = (req, res, next) => {
  const id = parseInt(req.params.id);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    const error = new Error(`Post: ${id} does not exist`);

    error.status = 404;

    return next(error);
  } else if (!req.body.title || !req.body.content) {
    const error = new Error("Please provide a title and content");

    error.status = 400;

    return next(error);
  }

  post.title = req.body.title;
  post.content = req.body.content;

  res.status(200).json(posts);
};

// Delete a post:
// DELETE /api/posts/:id

export const deletePost = (req, res, next) => {
  const id = parseInt(req.params.id);

  const post = posts.find((p) => p.id === id);

  if (!post) {
    const error = new Error(`Post: ${id} does not exist`);

    error.status = 404;

    return next(error);
  }

  posts = posts.filter((p) => p.id !== id);

  res.status(200).json(posts);
};
