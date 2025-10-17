import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // reference to User
  },
  { timestamps: true }
);

export default mongoose.model("CreateBlog", BlogSchema);
