const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 5000;

// ✅ Enable CORS for frontend on port 3000
app.use(cors({ origin: "http://localhost:3000" }));

// ✅ Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Plant Disease Detection API!");
});

// Form test route (optional)
app.get("/detect-disease", (req, res) => {
  res.send(`
    <h1>Plant Disease Detection</h1>
    <form action="/detect-disease" method="POST" enctype="multipart/form-data">
      <input type="file" name="image" />
      <button type="submit">Upload and Detect</button>
    </form>
  `);
});

// ✅ POST route to handle detection
app.post("/detect-disease", upload.single("image"), async (req, res) => {
  try {
    console.log("File received:", req.file);

    const imagePath = req.file.path;
    const image = fs.readFileSync(imagePath, { encoding: "base64" });
    console.log("Encoded image:", image);

    const response = await axios({
      method: "POST",
      url: "https://detect.roboflow.com/plant-disease-detection-3anip/1",
      params: {
        api_key: "04Y0Xj1iomCW60LchMdP",
      },
      data: image,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    console.log("Roboflow API response:", response.data);

    const predictions = response.data.predictions;
    if (predictions && predictions.length > 0) {
      const topPrediction = predictions[0];
      res.json({
        success: true,
        disease: topPrediction.class,
        confidence: topPrediction.confidence,
        details: topPrediction,
      });
    } else {
      res.json({ success: false, message: "No disease detected." });
    }

    fs.unlinkSync(imagePath);
  } catch (error) {
    console.error("Detection error:", error.response?.data || error.message);
    res.status(500).json({ success: false, error: error.response?.data || error.message });
  }
});

// ✅ Start the server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
