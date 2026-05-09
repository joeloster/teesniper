import { getAllCoursesByClubId } from "../funcs/queries.js";

function getCoursesByClubHandler(req, res) {
	try {
		const { clubId } = req.params;

		if (!clubId) return res.status(400).json({ message: "Missing club-id" });

		const courses = getAllCoursesByClubId(clubId);

		return res.status(200).json({ message: "Ok", data: courses });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default getCoursesByClubHandler;
