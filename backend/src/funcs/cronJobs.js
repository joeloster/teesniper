import cron from "node-cron";
import workflow from "./workflow.js";
import { deactivatePastWatches } from "./queries.js";

const TZ = "Europe/Stockholm";

let isRunning = false;
let count = 0;
export function triggerWorkflow() {
	cron.schedule(
		"0 */5 6-23 * * *",
		async () => {
			if (isRunning) return;
			isRunning = true;

			try {
				await workflow();
				console.log(count, "running", new Date().toISOString());
				count++;
			} catch (error) {
				console.log(error);
			} finally {
				isRunning = false;
			}
		},
		{
			timezone: TZ,
		},
	);
}

export function cleanupWatches() {
	cron.schedule(
		"0 0 23 * * *",
		() => {
			deactivatePastWatches();
		},
		{
			timezone: TZ,
		},
	);
}

// gör eventuellt ett nytt cronJob som kör på natten
// ett cronJob kan inte överlappa 00
