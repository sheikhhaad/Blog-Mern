import axios from "axios";
import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";

const Profile = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkuser = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/user",
          {},
          { withCredentials: true }
        );
        if (res.data.user) {
          // user verified
          console.log("Welcome,", res.data.user);
        }
      } catch (error) {
        console.error("Profile error:", error.response?.data || error.message);
        alert("Please login to access profile");
        navigate("/login");
      }
    };
    checkuser();
  }, []);

  return <div>Profile</div>;
};

export default Profile;
