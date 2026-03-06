import Certificate from "../models/Certificate.js";
import Event from "../models/Event.js";
import Participant from "../models/Participant.js";
import QRCode from "qrcode";

/* ================= GENERATE CERTIFICATES ================= */

export const generateCertificates = async (req, res) => {
  try {

    const { eventId } = req.body;

    if (!eventId) {
      return res.status(400).json({
        success: false,
        message: "Event ID required"
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    const participants = await Participant.find({ eventId });

    if (participants.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No participants found"
      });
    }

    const certificates = [];

    for (const p of participants) {

      const certificateId =
        "VK-" + Math.random().toString(36).substring(2, 8).toUpperCase();

      const verifyURL = `http://localhost:5173/certificate/${certificateId}`;

      const qrCode = await QRCode.toDataURL(verifyURL);

      const certificate = new Certificate({
        participantName: p.name,
        email: p.email.toLowerCase(),
        eventId: event._id,
        eventName: event.eventName,
        certificateId,
        qrCode
      });

      await certificate.save();

      certificates.push(certificate);
    }

    res.json({
      success: true,
      message: "Certificates generated successfully",
      certificates
    });

  } catch (err) {

    console.log("Certificate Generation Error:", err);

    res.status(500).json({
      success: false,
      message: "Server error while generating certificates"
    });
  }
};


/* ================= GET ALL CERTIFICATES ================= */

export const getCertificates = async (req, res) => {
  try {

    const certificates = await Certificate.find();

    res.json(certificates);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server error"
    });
  }
};


/* ================= VERIFY CERTIFICATE ================= */

export const verifyCertificate = async (req, res) => {
  try {

    const { certificateId } = req.params;

    const certificate = await Certificate.findOne({ certificateId });

    if (!certificate) {
      return res.json({
        valid: false,
        message: "Certificate not found"
      });
    }

    res.json({
      valid: true,
      certificate
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server error"
    });
  }
};