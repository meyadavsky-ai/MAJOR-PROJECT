require("dotenv").config();
const mongoose = require("mongoose");

async function run() {
  await mongoose.connect(process.env.ATLASDB_URL);
  console.log("DB NAAM:", mongoose.connection.name);
  console.log("USERS:", await mongoose.connection.db.collection("users").countDocuments());
  await mongoose.disconnect();
}
run();