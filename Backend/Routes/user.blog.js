import express from "express";
import IsLoggin from "../Middlewares/IsLoggin.js";
import { getAllBlogs, getUserBlogs } from "../Controllers/BlogController.js";

const router = express.Router();

// Get blogs of logged-in user
router.get("/userblogs", getAllBlogs);
router.get("/singleblogs", IsLoggin, getUserBlogs);

export default router;
