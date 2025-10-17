import createblog from "../Models/createblog.js";


export const createBlog = async (req, res) => {
  try {
    const { title, description } = req.body;
    const blog = await createblog.create({
      title,
      description,
      user: req.user.id, // from IsLoggin middleware
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
