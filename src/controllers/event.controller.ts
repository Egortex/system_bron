import { Request, Response } from "express";
import { createEvent } from "../services/event.service";

export async function create(req: Request, res: Response) {
	try {
		const { name, total_seats } = req.body ?? {};
		if (typeof name !== "string" || name.trim().length === 0) {
			return res.status(400).json({ error: "INVALID_NAME" });
		}
		if (!Number.isInteger(total_seats) || total_seats <= 0) {
			return res.status(400).json({ error: "INVALID_TOTAL_SEATS" });
		}

		const event = await createEvent({ name, totalSeats: total_seats });

		return res.status(201).json({
			id: event.id,
			name: event.name,
			total_seats: event.totalSeats,
			created_at: event.createdAt,
			updated_at: event.updatedAt,
		});
	} catch (err: any) {
		const msg = String(err?.message ?? "");
		if (msg === "INVALID_NAME") {
			return res.status(400).json({ error: "INVALID_NAME" });
		}
		if (msg === "INVALID_TOTAL_SEATS") {
			return res.status(400).json({ error: "INVALID_TOTAL_SEATS" });
		}
		console.error("EVENT_CREATE_ERROR", err);
		return res.status(500).json({ error: "INTERNAL_ERROR" });
	}
}
