// src/controllers/bookingController.ts
import { Request, Response } from "express";
import { reserveSeat } from "../services/bookings.service";

export async function reserve(req: Request, res: Response) {
	try {
		const { event_id, user_id } = req.body ?? {};
		if (
			typeof event_id !== "number" ||
			!Number.isInteger(event_id) ||
			typeof user_id !== "string" ||
			user_id.trim().length === 0
		) {
			return res.status(400).json({ error: "INVALID_PAYLOAD" });
		}

		const booking = await reserveSeat({ eventId: event_id, userId: user_id });

		return res.status(201).json({
			id: booking.id,
			event_id: booking.eventId,
			user_id: booking.userId,
			created_at: booking.createdAt,
		});
	} catch (err: any) {
		console.log("🚀 ~  ~ reserve ~ err:", err);
		const msg = String(err?.message ?? "");

		if (msg === "EVENT_NOT_FOUND") {
			return res.status(404).json({ error: "EVENT_NOT_FOUND" });
		}
		if (msg === "ALREADY_BOOKED") {
			return res.status(409).json({ error: "ALREADY_BOOKED" });
		}
		if (msg === "SOLD_OUT") {
			return res.status(409).json({ error: "SOLD_OUT" });
		}

		// Обработка нарушения уникального индекса (повторная бронь при гонке)
		if (err?.code === "P2002") {
			// Prisma unique constraint violation
			return res.status(409).json({ error: "ALREADY_BOOKED" });
		}

		console.error("UNKNOWN_ERROR", err);
		return res.status(500).json({ error: "INTERNAL_ERROR" });
	}
}
