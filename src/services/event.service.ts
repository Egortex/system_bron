import { prisma } from "../prisma";

type CreateEventInput = {
	name: string;
	totalSeats: number;
};

export async function createEvent({ name, totalSeats }: CreateEventInput) {
	if (!name || typeof name !== "string" || name.trim().length === 0) {
		throw new Error("INVALID_NAME");
	}
	if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
		throw new Error("INVALID_TOTAL_SEATS");
	}

	const event = await prisma.event.create({
		data: {
			name: name.trim(),
			totalSeats,
		},
		select: {
			id: true,
			name: true,
			totalSeats: true,
			createdAt: true,
			updatedAt: true,
		},
	});

	return event;
}
