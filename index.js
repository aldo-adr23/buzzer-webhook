const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: false }));

const PORT = process.env.PORT || 3000;

app.post("/incoming-call", (req, res) => {
  console.log(`[${new Date().toISOString()}] Buzzer call — pressing 9`);
  res.type("text/xml").send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Play digits="9"/>
</Response>`);
});

app.get("/", (req, res) => res.send("Buzzer webhook (press 9) is running ✅"));

app.listen(PORT, () => console.log(`Press-9 webhook running on port ${PORT}`));
