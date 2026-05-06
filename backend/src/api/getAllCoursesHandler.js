import { getAllCourses } from "../funcs/queries.js";

function getAllCoursesHandler(req, res) {
	try {
		const courses = getAllCourses();
		return res.status(200).json({ message: "Ok", data: courses });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default getAllCoursesHandler;
