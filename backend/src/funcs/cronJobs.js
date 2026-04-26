import cron from "node-cron";
import workflow from "./workflow.js";
import { deactivatePastWatches } from "./queries.js";

let isRunning = false;
export function triggerWorkflow() {
	cron.schedule("0 */20 6-23 * * *", async () => {
		if (isRunning) return;

		try {
			await workflow();
		} finally {
			isRunning = false;
		}
	});
}

export function cleanupWatches() {
	cron.schedule("0 0 23 * * *", () => {
		deactivatePastWatches();
	});
}
