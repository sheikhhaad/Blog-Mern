import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Signup = () => {
  let navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/auth/signup", form);
      console.log("Signup success:", res.data);
      alert("Account created successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Signup failed");
    }
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-[#0d0d1a] to-[#1a1a2e] font-[Raleway]">
      <div className="bg-[#1a1a2e] rounded-xl shadow-[0_0_24px_#00ff88] w-[380px] p-8">
        <h2 className="text-white text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-transparent border-b-2 border-gray-600 text-white py-2 px-2 focus:border-[#00ff88] outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full bg-transparent border-b-2 border-gray-600 text-white py-2 px-2 focus:border-[#00ff88] outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full bg-transparent border-b-2 border-gray-600 text-white py-2 px-2 focus:border-[#00ff88] outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full bg-transparent border-b-2 border-gray-600 text-white py-2 px-2 focus:border-[#00ff88] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-[#00ff88] text-[#0d0d1a] font-bold py-3 rounded-full shadow-[0_0_12px_#00ff88] hover:bg-[#00cc66] transition-all"
          >
            Sign Up
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-[#00ff88] hover:underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
