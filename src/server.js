console.log("🔥 server.js file executed");

require("dotenv").config();
const app = require("./app.js"); // 👈 IMPORTANT CHANGE

const PORT = process.env.PORT || 5000;

console.log("Type of app:", typeof app); // debug

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

