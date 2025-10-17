import createblog from "../Models/createblog";

// Get all blogs
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await createblog.find().populate("user", "name email");
    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get blogs of a single user
export const getUserBlogs = async (req, res) => {
  try {
    const blogs = await createblog.find({ user: req.user.id });
    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
