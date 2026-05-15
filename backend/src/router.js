import express from "express";
import authenticateUser from "./middleware/authenticateUser.js";
import register from "./auth/register.js";
import login from "./auth/login.js";
import logout from "./auth/logout.js";
import getUserWatchesHandler from "./api/getUserWatchesHandler.js";
import getAllCoursesHandler from "./api/getAllCoursesHandler.js";
import getCourseHandler from "./api/getCourseHandler.js";
import getAllClubsHandler from "./api/getAllClubsHandler.js";
import getCoursesByClubHandler from "./api/getCoursesByClubHandler.js";
import deactivateWatchHandler from "./api/deactivateWatchHandler.js";
import createWatchHandler from "./api/createWatchHandler.js";
import {
	rateLimiterRegister,
	rateLimitLogin,
	rateLimitCreateWatchMinute,
	rateLimitCreateWatchHour,
} from "./middleware/rateLimits.js";

import getUserHandler from "./api/admin/getUserHandler.js";
import getUserWatchesHandlerAdmin from "./api/admin/getUserWatchesAdmin.js";

const router = express.Router();

router.post("/register", rateLimiterRegister, register);
router.post("/login", rateLimitLogin, login);
router.post("/logout", logout);
router.get("/verifyAuth", authenticateUser, (req, res) => {
	return res.status(200).json({ message: "Ok", email: req.user.email });
});

router.get("/getUserWatches", authenticateUser, getUserWatchesHandler);
router.get("/getAllCourses", getAllCoursesHandler);
router.get("/getCourse/:courseId", getCourseHandler);
router.get("/getClubs", getAllClubsHandler);
router.get("/getCoursesByClub/:clubId", getCoursesByClubHandler);

router.post("/createWatch", authenticateUser, rateLimitCreateWatchMinute, rateLimitCreateWatchHour, createWatchHandler);
router.patch("/deactivateWatch", authenticateUser, deactivateWatchHandler);

// admin
router.get("/getUser/:email", getUserHandler);
// hämtar watches men går runt auth
router.get("/getUserWatchesAdmin/:userId", getUserWatchesHandlerAdmin);

export default router;
