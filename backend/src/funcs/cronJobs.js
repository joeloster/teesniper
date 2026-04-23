import cron from "node-cron";
import workflow from "./workflow.js";

// vill jag lägga till en guard?
export function triggerWorkflow() {
	cron.schedule("*/20 * 6-23 * * *", async () => {
		await workflow();
	});
}

export function cleanupWatches() {
	cron.schedule("* * * * * *", () => {
		// denna funktionen måste skrivas
		deleteOldWatches();
	});
}
