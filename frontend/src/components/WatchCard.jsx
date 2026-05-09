import { useQueryClient } from "@tanstack/react-query";
import useGet from "../api/useGet.js";
import useMutate from "../api/useMutate.js";
import Calendar from "../icons/Calendar.jsx";
import Clock from "../icons/Clock.jsx";
import Players from "../icons/Players.jsx";
import Course from "../icons/Course.jsx";
import Trash from "../icons/Trash.jsx";

function WatchCard({ watch }) {
	const queryClient = useQueryClient();

	const course = useGet(`getCourse/${watch.course_id}`);
	const { mutate: deactivateWatch } = useMutate("deactivateWatch", "PATCH");

	function handleDeactivateWatch(watchId) {
		deactivateWatch(
			{ watchId },
			{
				onSuccess: () => {
					queryClient.invalidateQueries({ queryKey: ["getUserWatches"] });
				},
			},
		);
	}

	function formatAndJustifyTime(timeInput) {
		const [hours, minutes] = timeInput.split(":");
		const adjusted = (parseInt(hours, 10) + 2) % 24;
		return `${String(adjusted).padStart(2, "0")}:${minutes}`;
	}

	function formatDate(dateStr) {
		return new Intl.DateTimeFormat("sv-SE", {
			day: "numeric",
			month: "long",
			year: "numeric",
		}).format(new Date(dateStr));
	}

	return (
		<div className="flex gap-2 bg-secondary text-sm p-3 rounded-xl">
			<div className="flex flex-col gap-2 w-full">
				<div className="flex items-center gap-2">
					<div
						className={`h-3 w-3 rounded-full ${watch.is_active == 1 ? "bg-green-400 animate-pulse" : "bg-red-400"}`}
					></div>
					<p className="font-semibold text-primary">
						{course.isPending ? "laddar" : course.data.data.club_name}
					</p>
				</div>
				<div className="flex items-center gap-1 text-primary/80">
					<Course size="12" />
					<p className="text-xs">{course.isPending ? "laddar" : course.data.data.name}</p>
				</div>

				<div className="flex items-center justify-between">
					<div className="flex gap-4 items-center">
						<div className="flex items-center gap-1 text-primary/80">
							<Calendar size="12" />
							<p className="text-xs">{formatDate(watch.date)}</p>
						</div>
						<div className="flex items-center gap-1 text-primary/80">
							<Clock size="12" />
							<p className="text-xs">
								{formatAndJustifyTime(watch.from_start_time)} -{" "}
								{formatAndJustifyTime(watch.to_start_time)}
							</p>
						</div>
						<div className="flex items-center gap-1 text-primary/80">
							<Players size="12" />
							<p className="text-xs">{watch.players}</p>
						</div>
					</div>
					{watch.is_active == 1 && (
						<button onClick={() => handleDeactivateWatch(watch.id)} className="text-primary">
							<Trash size="14" />
						</button>
					)}
				</div>
			</div>
		</div>
	);
}

export default WatchCard;
