import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/userblogs", {
          withCredentials: true,
        });
        setBlogs(res.data.blogs);
      } catch (error) {
        console.error("Fetch error:", error.response?.data || error.message);
        alert("Please login to access blogs");
        navigate("/login");
      }
    };

    fetchUserBlogs();
  }, []);

  return (
    <div>
      <h2>My Blogs</h2>
      {blogs.length > 0 ? (
        blogs.map((b) => (
          <div key={b._id} className="border p-4 my-2">
            <h3>{b.title}</h3>
            <p>{b.description}</p>
          </div>
        ))
      ) : (
        <p>No blogs found</p>
      )}
    </div>
  );
};

export default Home;
