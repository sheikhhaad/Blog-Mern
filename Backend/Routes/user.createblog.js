import express from "express";
import IsLoggin from "../Middlewares/IsLoggin.js";
import { createBlog } from "../Controllers/CreateBlog.js";

const router = express.Router();

router.post("/create", IsLoggin, createBlog);

export default router;
