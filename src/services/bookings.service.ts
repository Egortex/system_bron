import { prisma } from "../prisma";

type ReserveInput = {
	eventId: number;
	userId: string;
};

export async function reserveSeat({ eventId, userId }: ReserveInput) {
	return prisma.$transaction(async (tx) => {
		// Устанавливаем максимально строгую изоляцию для защиты от гонок
		await tx.$executeRawUnsafe("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");

		// событие существует
		const event = await tx.event.findUnique({
			where: { id: eventId },
			select: { id: true, totalSeats: true },
		});
		if (!event) {
			throw new Error("EVENT_NOT_FOUND");
		}

		// Блокируем двойное бронирование для этого пользователя на это событие
		const existing = await tx.booking.findUnique({
			where: { unique_user_per_event: { eventId, userId } },
		});
		if (existing) {
			throw new Error("ALREADY_BOOKED");
		}

		// Общее коллво
		const currentCount = await tx.booking.count({
			where: { eventId },
		});

		if (currentCount >= event.totalSeats) {
			throw new Error("SOLD_OUT");
		}

		const booking = await tx.booking.create({
			data: { eventId, userId },
		});

		return booking;
	});
}
