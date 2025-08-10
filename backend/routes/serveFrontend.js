const path = require("path");

const frontendPath = path.join(__dirname, "../dist");

const serveFrontend = (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
};

module.exports = serveFrontend;
