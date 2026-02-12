 import { useEffect, useState } from "react";
import "./Crud.css";

function Blog() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  
  const getAllPosts = async () => {
    try {
      const res = await fetch(
        "http://localhost:8001/api/post/User/getAllpost"
      );

      if (!res.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.log("Get error:", error.message);
    }
  };

  const createPost = async () => {
    try {
      const res = await fetch(
        "http://localhost:8001/api/post/User/createPost",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            content,
            isActive: true,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Create failed");
      }

      const data = await res.json();
      setPosts([data.data, ...posts]);

      setTitle("");
      setContent("");
    } catch (error) {
      console.log("Create error:", error.message);
    }
  };

  
  const updatePost = async () => {
    try {
      const res = await fetch(
        `http://localhost:8001/api/post/${editId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title,
            content,
            isActive: true,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Update failed");
      }

      const updatedPost = await res.json();

      setPosts(
        posts.map((post) =>
          post._id === editId ? updatedPost : post
        )
      );

      setEditId(null);
      setTitle("");
      setContent("");
    } catch (error) {
      console.log("Update error:", error.message);
    }
  };

  
  const deletePost = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:8001/api/post/${id}`,
        { method: "DELETE" }
      );

      if (!res.ok) {
        throw new Error("Delete failed");
      }

      setPosts(posts.filter((post) => post._id !== id));
    } catch (error) {
      console.log("Delete error:", error.message);
    }
  };

  //UI Frontend handles
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Fill all fields");
      return;
    }

    editId ? updatePost() : createPost();
  };

  
  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditId(post._id);
  };

  useEffect(() => {
    getAllPosts();
  }, [posts]);

  return (
    <div className="container">
      <h1>Mini Blog App (MERN CRUD)</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
        />

        <textarea
          placeholder="Post Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="input"
        />

        <button className="btn">
          {editId ? "Update Post" : "Create Post"}
        </button>
      </form>

      <hr />

      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="card">
          {posts.map((post) => (
            <div key={post._id} className="post">
              <h3>{post.title}</h3>
              <p>{post.content}</p>

              <div className="action">
                <button
                  className="btn"
                  onClick={() => handleEdit(post)}
                >
                  Edit
                </button>

                <button
                  className="btn"
                  onClick={() => deletePost(post._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blog;
