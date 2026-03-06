import express from "express";
import Certificate from "../models/Certificate.js";

const router = express.Router();

/* STUDENT LOGIN (email based) */
router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const certificates = await Certificate.find({ email });

    if (certificates.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({
      success: true,
      email,
      certificatesCount: certificates.length,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;