import { Router } from "express";
import { create } from "../controllers/event.controller";

const router = Router();

router.post("/events", create);

export default router;
