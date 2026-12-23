import db from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ADMIN LOGIN
export const adminLogin = async (req, res) => {
    try {
        const {
            identifier,
            emailOrUsername,
            password,
            role,
            rememberMe
        } = req.body || {};

        const loginIdentifier = String(
            identifier || emailOrUsername || ""
        ).trim().toLowerCase();

        const selectedRole = String(role || "").trim().toLowerCase();

        // Validation
        if (!loginIdentifier || !password || !selectedRole) {
            return res.status(400).json({
                success: false,
                message: "Email/username, password and role are required."
            });
        }

        const allowedRoles = ["super_admin", "staff_admin"];

        if (!allowedRoles.includes(selectedRole)) {
            return res.status(400).json({
                success: false,
                message: "Invalid admin role."
            });
        }

        // Find admin
        const [admins] = await db.execute(
            `SELECT id, full_name, username, email,
                    password_hash, role, is_active
             FROM admin_users
             WHERE (LOWER(email) = ? OR LOWER(username) = ?)
             AND role = ?
             LIMIT 1`,
            [loginIdentifier, loginIdentifier, selectedRole]
        );

        if (admins.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid login credentials or role."
            });
        }

        const admin = admins[0];

        // Check account status
        if (!admin.is_active) {
            return res.status(403).json({
                success: false,
                message: "Your admin account is inactive. Contact Super Admin."
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid login credentials."
            });
        }

        // Generate JWT
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        const token = jwt.sign(
            {
                id: admin.id,
                role: admin.role,
                type: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: rememberMe ? "30d" : "1d"
            }
        );

        // Update last login
        await db.execute(
            `UPDATE admin_users
             SET last_login_at = CURRENT_TIMESTAMP
             WHERE id = ?`,
            [admin.id]
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",
            token,
            admin: {
                id: admin.id,
                full_name: admin.full_name,
                username: admin.username,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        console.error("Admin Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};


// GET LOGGED-IN ADMIN DETAILS
export const getAdminProfile = async (req, res) => {
    try {
        const [admins] = await db.execute(
            `SELECT id, full_name, username, email, role,
                    is_active, last_login_at, created_at
             FROM admin_users
             WHERE id = ?
             LIMIT 1`,
            [req.admin.id]
        );

        if (admins.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Admin not found."
            });
        }

        return res.status(200).json({
            success: true,
            admin: admins[0]
        });

    } catch (error) {
        console.error("Admin Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};