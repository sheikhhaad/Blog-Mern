import React, { useState } from "react";
import axios from "axios";

const CreateBlog = () => {
  const [blog, setBlog] = useState({ title: "", description: "" });

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:5000/api/create",
      blog,
      { withCredentials: true }
    );
    console.log("Blog Created:", res.data); // server response dekho
    setBlog({ title: "", description: "" }); // form reset
  } catch (error) {
    console.error("Blog creation error:", error.response?.data || error.message);
    alert(error.response?.data?.error || "Failed to create blog");
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-[#0d0d1a] to-[#1a1a2e] font-[Raleway]">
      <div className="w-[400px] bg-[#1a1a2e] shadow-[0_0_24px_#00ff88] rounded-[15px] p-8">
        <h2 className="text-center text-[#00ff88] text-2xl font-bold mb-6">
          Create Blog
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-[#00ff88] mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={blog.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              className="w-full bg-transparent border-b-2 border-[#444] text-white focus:border-[#00ff88] outline-none py-2"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[#00ff88] mb-2">Description</label>
            <textarea
              name="description"
              value={blog.description}
              onChange={handleChange}
              placeholder="Write your blog description..."
              rows="5"
              className="w-full bg-transparent border-b-2 border-[#444] text-white focus:border-[#00ff88] outline-none py-2 resize-none"
              required
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#00ff88] text-[#0d0d1a] font-bold uppercase py-3 rounded-full shadow-[0_0_12px_#00ff88] hover:bg-[#00cc66] hover:shadow-[0_0_20px_#00ff88] transition-all"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
