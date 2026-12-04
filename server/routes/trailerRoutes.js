import express from "express";
import { getTrailers } from "../controllers/trailerController.js";

const trailerRouter = express.Router();

trailerRouter.get("/all", getTrailers);

export default trailerRouter;
