import express from "express";
import Certificate from "../models/Certificate.js";
import {
  generateCertificates,
  getCertificates,
  verifyCertificate,
} from "../controllers/certificateController.js";

const router = express.Router();

/* ADMIN */
router.post("/generate", generateCertificates);
router.get("/", getCertificates);

/* PUBLIC VERIFY */
router.get("/verify/:certificateId", verifyCertificate);

/* STUDENT CERTIFICATES */
router.get("/student/email/:email", async (req, res) => {
  try {

    const email = decodeURIComponent(req.params.email);

    const certificates = await Certificate.find({
      email: email.toLowerCase()
    });

    res.json(certificates);

  } catch (error) {

    console.log(error);
    res.status(500).json({ message: "Server error" });

  }
});

export default router;