import getTimeTable from "./backend/src/funcs/getTimeTable.js";

async function run() {
	const timeTables = await getTimeTable(
		"2026-05-14",
		"13794bff-9231-4dd9-bea0-283076683c0e",
		"6ef4963d-b67c-4071-ad8d-38550aeddbb6",
		"https://www.troxhammargk.se",
	);

	const array = [];
	for (const t of timeTables.slots) {
		array.push(t);
	}

	// return timeTables;
	return array;
}

const timeTables = await run();
console.log(timeTables);

// används under dev för att kolla format på api-respons
