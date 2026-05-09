import { getAllclubs } from "../funcs/queries.js";

function getAllClubsHandler(req, res) {
	try {
		const clubs = getAllclubs();
		return res.status(200).json({ message: "Ok", data: clubs });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default getAllClubsHandler;
