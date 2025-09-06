import express from "express";
// import mongoose from "mongoose";
import cors from "cors";
import connectDB from "./DB/connect.js";
dotenv.config();
// const Match = require("./models/Match"); // <-- Add this line
import Match from "./models/match.js";
import dotenv from "dotenv";


const app = express();
app.use(express.json());
app.use(cors());




// ...existing imports...

// Save match
app.post("/allmatches", async(req, res) => {
    try {
        // Save the match fields directly, not wrapped in { match }
        const newMatch = new Match(req.body);
        const savedMatch = await newMatch.save();
        res.status(201).json(savedMatch);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all matches
app.get("/matches", async(req, res) => {
    try {
        const matches = await Match.find().sort({ createdAt: -1 }); // latest first
        res.status(200).json(matches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get recent 3 matches
app.get("/matches/recent", async(req, res) => {
    try {
        // Use createdAt for sorting if available
        const matches = await Match.find().sort({ createdAt: -1 }).limit(3);
        res.json(matches);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get single match by ID
app.get("/matches/:id", async(req, res) => {
    try {
        const match = await Match.findById(req.params.id);
        if (!match) return res.status(404).json({ error: "Match not found" });
        res.json(match);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});




const PORT = process.env.PORT;

const start = async function() {
    try {
        await connectDB();
        console.log("connected to database");
        app.listen(PORT, () => {
            console.log(`Server is listening on PORT ${PORT}...`);
        });
    } catch (error) {
        console.log(error);
    }
};

start();