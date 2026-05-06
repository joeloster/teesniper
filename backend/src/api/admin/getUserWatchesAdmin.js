import { getUserWatches } from "../../funcs/queries.js";

function getUserWatchesHandlerAdmin(req, res) {
	try {
		const { userId } = req.params;

		const watches = getUserWatches(userId);

		return res.status(200).json({ message: "Ok", data: watches });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default getUserWatchesHandlerAdmin;
