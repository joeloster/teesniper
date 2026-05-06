import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import router from "./router.js";
import { triggerWorkflow, cleanupWatches } from "./funcs/cronJobs.js";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const distPath = path.join(dirname, "../../frontend/dist");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

app.set("trust proxy", 1);

app.use("/api", router);

triggerWorkflow();
cleanupWatches();

app.use(express.static(distPath));
app.get("/{*path}", (req, res) => {
	res.sendFile(path.join(distPath, "index.html"));
});

const PORT = 3039;
app.listen(PORT);
