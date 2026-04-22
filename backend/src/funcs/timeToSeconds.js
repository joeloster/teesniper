function timeToSeconds(timeStr) {
	const time = timeStr.includes("T") ? timeStr.split("T")[1].replace("Z", "").split(".")[0] : timeStr;

	const [h, m, s] = time.split(":").map(Number);
	return h * 3600 + m * 60 + s;
}

export default timeToSeconds;

// gör om tider på iso-format eller hh:mm::ss till antal sekunder från midnatt. används bara vid jämförelse för tider på samma dag.
