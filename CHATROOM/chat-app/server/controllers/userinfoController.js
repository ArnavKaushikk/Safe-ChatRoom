import { genSalt } from "bcrypt";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { compare } from "bcrypt";
import User from "../models/User.js";
import configDotenv from "dotenv";
import jwt from "jsonwebtoken";


const userExists = await User.findOne({Email});

const tokenCreator = (userId, res) => {
    const token = jwt.sign({ userId }, process.env.JWT_TOKEN, {
        expiresIn: "10d"
    });
    res.cookie("jwt", token, {
        httpOnly: true, // protect from xss attack
        secure: true,
        sameSite: "strict", // protect from csrf attack
    })
};


const register = async (req, res) => {
    try {
        const { Username, Password, Email } = req.body;

        if (userExists) {
            return res.status(400).json({ error: "User already exists" });
        }

        const salt = await genSalt(10);
        const hashedPassword = await bcrypt.hash(Password, salt);

        const newUser = new User({
            Username,
            Password: hashedPassword,
            Email
        });

        await newUser.save();

        tokenCreator(newUser._id, res);

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
 