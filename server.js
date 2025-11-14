import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let participants = []; // store participants

// Add a participant
app.post("/add", (req, res) => {
  const { name } = req.body;
  participants.push(name);
  res.json({ success: true, participants });
});

// Get participant list
app.get("/list", (req, res) => {
  res.json({ participants });
});

// Pick a winner
app.post("/pick", (req, res) => {
  if (participants.length === 0) {
    return res.json({ error: "No participants left" });
  }

  let winner = participants[Math.floor(Math.random() * participants.length)];
  participants = participants.filter(p => p !== winner);

  res.json({ success: true, winner, remaining: participants });
});

app.post("/delete", (req, res) => {
  const { name } = req.body;
  participants = participants.filter(p => p !== name);
  res.send({ success: true, participants });
});


// Reset for the next month
app.post("/reset", (req, res) => {
  participants = [];
  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on port 5000"));
