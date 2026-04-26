import express from "express";
import authenticateUser from "./middleware/authenticateUser.js";
import register from "./auth/register.js";
import login from "./auth/login.js";
import logout from "./auth/logout.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/verifyAuth", authenticateUser, (req, res) => {
	return res.status(200).json({ message: "Ok" });
});

export default router;
