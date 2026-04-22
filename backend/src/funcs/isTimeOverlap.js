import timeToSeconds from "./timeToSeconds.js";

function isTimeOverlap(apiTime, watch) {
	const watchFromStartTimeInSeconds = timeToSeconds(watch.from_start_time);
	const watchToStartTimeInSeconds = timeToSeconds(watch.to_start_time);
	const apiTimeInSeconds = timeToSeconds(apiTime);

	if (apiTimeInSeconds >= watchFromStartTimeInSeconds && apiTimeInSeconds <= watchToStartTimeInSeconds) {
		return true;
	}

	return false;
}

export default isTimeOverlap;

// kollar om tid från ett api objekt ligger mellan tiderna för en watch.
