import getTimeTable from "./backend/src/funcs/getTimeTable.js";
import { dates } from "./dates.js";

async function run() {
	const allTimeTables = [];
	for (const date of dates) {
		let timeTables = await getTimeTable("https://www.troxhammargk.se", date);
		allTimeTables.push(timeTables.slots[45]);
	}

	return allTimeTables;
}

const timeTables = await run();
console.log(timeTables);

// används under dev för att kolla format på api-respons
