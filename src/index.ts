import cors from "cors";
import express, { Express } from "express";
import bookingsRoute from "./routes/bookings.route";
import eventRoutes from "./routes/event.route";

const app: Express = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());

app.use("/api/bookings", bookingsRoute);
app.use("/api/bookings", eventRoutes);

app.listen(port, () => {
	console.log(`[server]: Server is running at http://localhost:${port}`);
});
