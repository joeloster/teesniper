import express from "express";
import cors from "cors";
import router from "./router.js";
import matchingWorkflow from "./funcs/matchingWorkflow.js";

const app = express();

app.use(express.json());
// fixa rätt cors setup
app.use(cors());
app.use(router);

setTimeout(async () => {
	await matchingWorkflow();
}, 2000);

const port = 3029;
app.listen(port, () => {
	console.log(`Running on port ${port}`);
});
