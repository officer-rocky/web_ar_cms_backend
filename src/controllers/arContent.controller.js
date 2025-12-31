const pool = require("../db");

// GET all content
exports.getAllContent = async (req, res) => {
  const result = await pool.query("SELECT * FROM ar_content ORDER BY id DESC");
  res.json(result.rows);
};

// CREATE content
exports.createContent = async (req, res) => {
  const {
    title,
    description,
    model_url,
    marker_image_url,
    button_text,
    redirect_link
  } = req.body;

  await pool.query(
    `INSERT INTO ar_content
     (title, description, model_url, marker_image_url, button_text, redirect_link)
     VALUES ($1,$2,$3,$4,$5,$6)`,
    [title, description, model_url, marker_image_url, button_text, redirect_link]
  );

  res.status(201).json({ message: "Content created successfully" });
};

// UPDATE content
exports.updateContent = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  await pool.query(
    "UPDATE ar_content SET title=$1, description=$2 WHERE id=$3",
    [title, description, id]
  );

  res.json({ message: "Content updated" });
};

// DELETE content
exports.deleteContent = async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM ar_content WHERE id=$1", [id]);
  res.json({ message: "Content deleted" });
};
