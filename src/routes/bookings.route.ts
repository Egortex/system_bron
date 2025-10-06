import { Router } from "express";
import { reserve } from "../controllers/bookings.controller";

const router = Router();

router.post("/reserve", reserve);

export default router;
