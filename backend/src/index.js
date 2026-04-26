import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./router.js";
import workflow from "./funcs/workflow.js";
import { triggerWorkflow } from "./funcs/cronJobs.js";
import { cleanupWatches } from "./funcs/cronJobs.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
	cors({
		origin: "http://localhost:5173",
		credentials: true,
	}),
);

app.use("/api", router);

setTimeout(async () => {
	await workflow();
}, 2000);

// triggerWorkflow();
// cleanupWatches();

const port = 3029;
app.listen(port, () => {
	console.log(`Running on port ${port}`);
});
