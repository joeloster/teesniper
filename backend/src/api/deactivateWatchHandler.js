import { deactivateWatch } from "../funcs/queries.js";

function deactivateWatchHandler(req, res) {
	try {
		const userId = req.user.userId;
		const { watchId } = req.body;

		if (!watchId) return res.status(400).json({ message: "Missing watch-id" });

		deactivateWatch(watchId, userId);

		return res.status(200).json({ message: "Ok" });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default deactivateWatchHandler;
