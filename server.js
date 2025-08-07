const express = require("express");
const connectDB = require("./models/db");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
connectDB();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Inventory Api is Running");
});

app.get("/health", (req, res) => {
  res.send({ status: "server is running healthy" });
});

app.use("/items", itemRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
