import express from "express";
import cors from "cors";
import router from "./router.js";
import workflow from "./funcs/workflow.js";
import { triggerWorkflow } from "./funcs/cronJobs.js";

const app = express();

app.use(express.json());
// fixa rätt cors setup
app.use(cors());
app.use(router);

setTimeout(async () => {
	await workflow();
}, 2000);

// triggerWorkflow();

const port = 3029;
app.listen(port, () => {
	console.log(`Running on port ${port}`);
});
