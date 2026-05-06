import { getUserByEmail } from "../../funcs/queries.js";

function getUserHandler(req, res) {
	try {
		const { email } = req.params;

		if (!email) return res.status(400).json({ message: "email missing" });

		const user = getUserByEmail(email);

		if (!user) return res.status(404).json({ message: "No user found" });

		return res.status(200).json({ message: "Ok", data: user });
	} catch (error) {
		console.log(error);
		return res.status(500).json({ message: "Internal server error while fetching user" });
	}
}

export default getUserHandler;
