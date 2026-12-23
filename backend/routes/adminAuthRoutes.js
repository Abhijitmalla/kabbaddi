import express from "express";

import {
    adminLogin,
    getAdminProfile
} from "../controllers/adminAuthController.js";

import {
    verifyAdminToken
} from "../middleware/adminAuth.js";

const router = express.Router();

// Admin login
router.post("/login", adminLogin);

// Get logged-in admin profile
router.get("/me", verifyAdminToken, getAdminProfile);

export default router;  