import Participant from "../models/Participant.js";

export const addParticipant = async (req, res) => {
  try {
    const { name, email, eventId } = req.body;

    const participant = new Participant({
      name,
      email,
      eventId,
    });

    await participant.save();

    res.status(201).json({
      message: "Participant added successfully",
      participant,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding participant" });
  }
};