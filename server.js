const express = require("express");
const cors = require("cors");
const resumeRoute = require("./routes/resume");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/resume", resumeRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
