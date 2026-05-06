import { createWatch } from "../funcs/queries.js";

function createWatchHandler(req, res) {
	try {
		const userId = req.user.userId;
		const { date, fromStartTime, toStartTime, players, courseId } = req.body;

		if (!date || !fromStartTime || !toStartTime || !players || !courseId) {
			return res.status(400).json({ message: "Missing values to create watch" });
		}

		createWatch(userId, date, fromStartTime, toStartTime, players, courseId);

		return res.status(200).json({ message: "Ok" });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default createWatchHandler;
