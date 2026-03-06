import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
{
  participantName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event"
  },

  eventName: {
    type: String,
    required: true
  },

  certificateId: {
    type: String,
    required: true,
    unique: true
  },

  qrCode: {
    type: String
  }

},
{ timestamps: true }
);

const Certificate = mongoose.model("Certificate", certificateSchema);

export default Certificate;