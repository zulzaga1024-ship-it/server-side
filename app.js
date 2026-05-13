const express = require("express");
const cors = require("cors");
const connectDB = require("./db/connection.js");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/gishuun", async (req, res) => {
  try {
    const db = await connectDB();

    const [result] = await db.execute("SELECT * FROM gishuun");

    res.json({
      statusCode: 200,
      message: "Гишүүдийн жагсаалт",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: "Алдаа гарлаа",
      error: error.message,
    });
  }
});

app.post("/gishuun", async (req, res) => {
  try {
    const db = await connectDB();

    const { name, phone, address } = req.body;

    const [result] = await db.execute(
      "INSERT INTO gishuun (name, phone, address) VALUES (?, ?, ?)",
      [name, phone, address]
    );

    res.json({
      statusCode: 201,
      message: "Гишүүн амжилттай нэмэгдлээ",
      data: {
        id: result.insertId,
        name,
        phone,
        address,
      },
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: "Алдаа гарлаа",
      error: error.message,
    });
  }
});

app.put("/gishuun/:id", async (req, res) => {
  try {
    const db = await connectDB();

    const id = req.params.id;
    const { name, phone, address } = req.body;

    await db.execute(
      "UPDATE gishuun SET name = ?, phone = ?, address = ? WHERE id = ?",
      [name, phone, address, id]
    );

    res.json({
      statusCode: 200,
      message: `${id} id-тай гишүүн засагдлаа`,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: "Алдаа гарлаа",
      error: error.message,
    });
  }
});

app.delete("/gishuun/:id", async (req, res) => {
  try {
    const db = await connectDB();

    const id = req.params.id;

    await db.execute("DELETE FROM gishuun WHERE id = ?", [id]);

    res.json({
      statusCode: 200,
      message: `${id} id-тай гишүүн устгагдлаа`,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: "Алдаа гарлаа",
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} port дээр ажиллаж байна`);
});