const admin = require("firebase-admin");
require("dotenv").config();

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://first-project-4714a-default-rtdb.firebaseio.com/"
});

const db = admin.database();

module.exports = db;