import mongoose from "mongoose";

const trailerSchema = new mongoose.Schema(
  {
    image: { type: String, required: true },
    videoUrl: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

const Trailer = mongoose.model("Trailer", trailerSchema);

export default Trailer;
