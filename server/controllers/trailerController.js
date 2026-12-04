import Trailer from "../models/Trailer.js";

export const getTrailers = async (req, res) => {
  try {
    const trailers = await Trailer.find().sort({ createdAt: 1 });
    res.json({ success: true, trailers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
