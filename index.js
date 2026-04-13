const express = require("express");
const admin = require("firebase-admin");

const app = express();
app.use(express.json());

// Firebase service account
const serviceAccount = require("./serviceAccount.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// API to send notification
app.post("/send", async (req, res) => {
  try {
    const { token, message } = req.body;

    const payload = {
      notification: {
        title: "New Message",
        body: message
      }
    };

    await admin.messaging().sendToDevice(token, payload);

    res.send("Sent");
  } catch (e) {
    console.log(e);
    res.status(500).send("Error");
  }
});

app.listen(3000, () => console.log("Server running"));