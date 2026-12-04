import "dotenv/config";
import mongoose from "mongoose";
import Movie from "../models/Movie.js";
import Show from "../models/Show.js";
import Trailer from "../models/Trailer.js";
import { demoMovies, demoTrailers } from "../seeds/demoData.js";

const samplePrices = [49, 59, 79, 81];

const createRandomShowDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1 + Math.floor(Math.random() * 7));
  date.setHours(10 + Math.floor(Math.random() * 12), Math.random() < 0.5 ? 0 : 30, 0, 0);
  return date;
};

const seedDemoData = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required to seed demo data.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  let moviesInserted = 0;
  let showsInserted = 0;
  let trailersInserted = 0;

  try {
    for (const movieData of demoMovies) {
      let movie = await Movie.findById(movieData._id);
      if (!movie) {
        movie = await Movie.create(movieData);
        moviesInserted += 1;
      }

      const hasShows = await Show.exists({ movie: movie._id });
      if (!hasShows) {
        await Show.create({
          movie: movie._id,
          showDateTime: createRandomShowDate(),
          showPrice: samplePrices[Math.floor(Math.random() * samplePrices.length)],
        });
        showsInserted += 1;
      }
    }

    for (const trailerData of demoTrailers) {
      const result = await Trailer.updateOne(
        { videoUrl: trailerData.videoUrl },
        { $setOnInsert: trailerData },
        { upsert: true }
      );
      trailersInserted += result.upsertedCount;
    }

    console.log(
      `Seed complete: ${moviesInserted} movies, ${showsInserted} shows, ${trailersInserted} trailers inserted.`
    );
  } finally {
    await mongoose.disconnect();
  }
};

seedDemoData().catch((error) => {
  console.error("Demo data seeding failed:", error);
  process.exitCode = 1;
});
