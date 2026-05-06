import { getCourse } from "../funcs/queries.js";

function getCourseHandler(req, res) {
	try {
		const { courseId } = req.params;

		if (!courseId) return res.status(400).json({ message: "Missing course-id" });

		const course = getCourse(courseId);

		return res.status(200).json({ message: "Ok", data: course });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error" });
	}
}

export default getCourseHandler;
