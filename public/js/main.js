const output = document.querySelector("#output");

const button = document.querySelector("#get-posts-btn");

const form = document.querySelector("#add-post-form");

// const PORT = process.env.PORT || 8000;

// Get and show posts
async function showPosts() {
  try {
    const res = await fetch("http://localhost:8000/api/posts");

    if (!res.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await res.json();

    output.innerHTML = "";

    posts.forEach((post) => {
      const titleElement = document.createElement("div");

      titleElement.textContent = post.title;

      output.appendChild(titleElement);

      const contentElement = document.createElement("div");

      contentElement.textContent = post.content;

      output.appendChild(contentElement);
    });
  } catch (error) {
    console.log("Error fetching posts: ", error);
  }
}

// Submit new post:
async function addPost(e) {
  e.preventDefault();

  const formData = new FormData(this);

  const title = formData.get("title");

  const content = formData.get("content");

  try {
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to add post");
    }

    const newPost = await res.json();

    const titleElement = document.createElement("div");

    titleElement.textContent = newPost.title;

    output.appendChild(titleElement);

    const contentElement = document.createElement("div");

    contentElement.textContent = newPost.content;

    output.appendChild(contentElement);

    showPosts();
  } catch (error) {
    console.error("Error adding post: ", error);
  }
}

// Event listeners
button.addEventListener("click", showPosts);

form.addEventListener("submit", addPost);
