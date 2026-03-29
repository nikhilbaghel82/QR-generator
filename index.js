const express = require("express");
const QRCode = require("qrcode");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", { qr: null, url: null, error: null });
});

app.post("/generate", async (req, res) => {
  const { url } = req.body;

  if (!url || url.trim() === "") {
    return res.render("index", { qr: null, url: null, error: "Please enter a valid URL." });
  }

  try {
    const qrDataURL = await QRCode.toDataURL(url.trim(), {
      width: 300,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    });
    res.render("index", { qr: qrDataURL, url: url.trim(), error: null });
  } catch (err) {
    res.render("index", { qr: null, url: null, error: "Failed to generate QR code." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`running at http://localhost:${PORT}`));