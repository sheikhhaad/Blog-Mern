import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./DB/index.js";
import userRoute from "./Routes/user.Route.js";
import userProfile from "./Routes/user.authenticate.js";
import userCreate from "./Routes/user.createblog.js";
import userblog from "./Routes/user.blog.js";



dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// middlewares
// CORS setup (important)
app.use(
  cors({
    origin: "http://localhost:5173", // frontend ka URL
    credentials: true, // cookies allow
  })
);
app.use(cookieParser());
app.use(express.json());

// routes
app.use("/auth", userRoute);
app.use("/api", userProfile, userCreate, userblog)


app.get("/", (req, res) => {
  res.send("Hello World!");
});

// ✅ connect DB then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed", err);
  });
