const User = require("../models/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// Register
exports.register = async (req, res) => {
    try {
        const { name, username, email, password } = req.body;
        if (!name || !username || !email || !password) {
            return res.status(400).json({
                message: "All fields are not required"
            });
        }
        // password check 
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 digit"
            });
        }
        // user exist or not
        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase() },
                { username: username.toLowerCase() }
            ]
        });
        if (existingUser) {
            return res.status(409).json({
                message: "Email or username already exist"
            });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({
            name,
            username,
            email,
            passwordHash,

        });
        const token = generateToken(user._id);
        res.status(201).json({
            message: "Registration successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email,
            }
        });
    }
    catch (error) {
        console.error("registeration error:", error);
        res.status(500).json({
            message: "Registeration failed"
        });
    }
};

// login

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "email or password are required" });
        }

        const user = await User.findOne({ email: email.toLowerCase() }).select("+passwordHash");//By default, User schema defines passwordHash with select: false, it won't be returned in queries.
        // Using +passwordHash explicitly includes it in the result.

        if (!user) {
            return res.status(401).json({ message: "invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ message: "password is incorrect" });
        }

        const token = generateToken(user._id);
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                username: user.username,
                email: user.email
            }
        });

    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "login failed"
        });
    }

};