const posts = [
  { id: 1, title: "First Post" },
  { id: 2, title: "Second Post" },
  {
    id: 3,
    title: "Third Post",
  },
];

const getPosts = () => {
  return posts;
};

export const getPostsLength = () => {
  return posts.length;
};

export default getPosts;
