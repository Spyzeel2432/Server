const express = require("express");
const app = express();

app.use(express.json());

let latestData = {
  flow: 0,
  level: 0,
  pressure: 0
};

// ESP32 sends data here
app.post("/api/data", (req, res) => {
  latestData = req.body;
  res.send("OK");
});

// Dashboard reads data here
app.get("/api/data", (req, res) => {
  res.json(latestData);
});

app.listen(3000, () => console.log("Server running"));
