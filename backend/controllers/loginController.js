
import db from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Allowed roles
const allowedRoles = [
    "buyer",
    "seller",
    "serviceprovider"
];

// Generate JWT token
const generateToken = (user, rememberMe = false) => {
    return jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: rememberMe ? "30d" : "1d"
        }
    );
};


// REGISTER USER
export const registerUser = async (req, res) => {
    try {
        const {
            fullName,
            email,
            mobile,
            password,
            role
        } = req.body || {};

        const selectedRole = String(role || "").trim().toLowerCase();

        if (!fullName || !password || !selectedRole) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        if (!email && !mobile) {
            return res.status(400).json({
                success: false,
                message: "Email or mobile number is required."
            });
        }

        if (!allowedRoles.includes(selectedRole)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role selected."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters."
            });
        }

        const cleanEmail = email
            ? String(email).trim().toLowerCase()
            : null;

        const cleanMobile = mobile
            ? String(mobile).trim()
            : null;

        // Check existing user
        const [existingUser] = await db.execute(
            `SELECT id FROM users
             WHERE (email IS NOT NULL AND email = ?)
             OR (mobile IS NOT NULL AND mobile = ?)
             LIMIT 1`,
            [cleanEmail, cleanMobile]
        );

        if (existingUser.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Email or mobile number already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert user
        const [result] = await db.execute(
            `INSERT INTO users
            (full_name, email, mobile, password, role)
            VALUES (?, ?, ?, ?, ?)`,
            [
                fullName.trim(),
                cleanEmail,
                cleanMobile,
                hashedPassword,
                selectedRole
            ]
        );

        const user = {
            id: result.insertId,
            fullName: fullName.trim(),
            email: cleanEmail,
            mobile: cleanMobile,
            role: selectedRole
        };

        const token = generateToken(user);

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            token,
            user
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            success: false,
            message: "Registration failed."
        });
    }
};


// LOGIN USER
export const loginUser = async (req, res) => {
    try {
        const {
            identifier,
            password,
            role,
            rememberMe
        } = req.body || {};

        const selectedRole = String(role || "").trim().toLowerCase();
        const loginIdentifier = String(identifier || "").trim();

        if (!loginIdentifier || !password || !selectedRole) {
            return res.status(400).json({
                success: false,
                message: "Email/mobile, password and role are required."
            });
        }

        if (!allowedRoles.includes(selectedRole)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role selected."
            });
        }

        // Determine email or mobile login
        const isEmail = loginIdentifier.includes("@");

        const [users] = await db.execute(
            `SELECT * FROM users
             WHERE ${isEmail ? "email" : "mobile"} = ?
             AND role = ?
             LIMIT 1`,
            [
                isEmail
                    ? loginIdentifier.toLowerCase()
                    : loginIdentifier,
                selectedRole
            ]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email/mobile, password or role."
            });
        }

        const user = users[0];

        if (!user.is_active) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email/mobile, password or role."
            });
        }

        const userData = {
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            mobile: user.mobile,
            role: user.role
        };

        const token = generateToken(
            userData,
            rememberMe === true || rememberMe === "true"
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: userData
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed."
        });
    }
};
