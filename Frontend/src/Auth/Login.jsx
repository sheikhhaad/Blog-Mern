import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post(
      "http://localhost:5000/auth/login",
      form, // yahan data jaata hai
      { withCredentials: true } // config object
    );
    console.log("Server response:", res.data);
    console.log("Login successful");
    navigate("/");
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    alert(error.response?.data?.error || "Login failed");
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-[#0d0d1a] to-[#1a1a2e] font-[Raleway]">
      <div className="relative h-[600px] w-[360px] rounded-[15px] bg-gradient-to-r from-[#1a1a2e] to-[#2c2c54] shadow-[0_0_24px_#00ff88] overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <span
            className="absolute rotate-45 blur-sm opacity-20 bg-[#00ff88] rounded-tr-[72px]"
            style={{
              height: "520px",
              width: "520px",
              top: "-50px",
              right: "120px",
            }}
          ></span>

          <span
            className="absolute rotate-45 blur-sm opacity-30 bg-[#ff0088] rounded-[32px]"
            style={{
              height: "220px",
              width: "220px",
              top: "-172px",
              right: "0",
            }}
          ></span>

          <span
            className="absolute rotate-45 blur-sm opacity-25 rounded-[32px]"
            style={{
              height: "540px",
              width: "190px",
              top: "-24px",
              right: "0",
              background: "linear-gradient(270deg, #00ff88, #ff0088)",
            }}
          ></span>

          <span
            className="absolute rotate-45 blur-sm opacity-40 bg-[#2c2c54] rounded-[60px]"
            style={{
              height: "400px",
              width: "200px",
              top: "420px",
              right: "50px",
            }}
          ></span>
        </div>

        {/* Login Content */}
        <div className="relative z-10 h-full p-8 pt-40">
          <form onSubmit={handleSubmit} className="w-[320px]">
            {/* Email */}
            <div className="relative py-5">
              <i className="fas fa-user absolute top-[30px] text-[#00ff88]"></i>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="bg-transparent border-b-2 border-[#444] pl-6 pb-2 text-white font-bold w-3/4 focus:outline-none focus:border-[#00ff88] transition-colors"
                required
              />
            </div>

            {/* Password */}
            <div className="relative py-5">
              <i className="fas fa-lock absolute top-[30px] text-[#00ff88]"></i>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="bg-transparent border-b-2 border-[#444] pl-6 pb-2 text-white font-bold w-3/4 focus:outline-none focus:border-[#00ff88] transition-colors"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-[#00ff88] text-[#0d0d1a] font-bold uppercase mt-8 py-4 px-5 w-full rounded-full flex items-center justify-between shadow-[0_0_12px_#00ff88] hover:bg-[#00cc66] hover:shadow-[0_0_20px_#00ff88] transition-all"
            >
              <span>Log In Now</span>
              <i className="fas fa-chevron-right text-2xl"></i>
            </button>
          </form>

          {/* Social Login */}
          <div className="absolute bottom-0 right-0 text-white text-center w-[160px] h-[140px]">
            <h3 className="text-sm mb-2 uppercase">Log in via</h3>
            <div className="flex items-center justify-center">
              {["instagram", "facebook", "twitter"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="text-white px-2 text-lg transition-transform hover:scale-150 hover:text-[#00ff88] hover:drop-shadow-[0_0_12px_#00ff88]"
                >
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
