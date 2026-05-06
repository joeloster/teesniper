import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import useMutate from "../api/useMutate.js";
import useGet from "../api/useGet.js";
import Dashboard_header from "../components/Dashboard_header.jsx";
import DatePickerComp from "../components/DatePickerComp.jsx";
import Spinner from "../components/Spinner.jsx";
import WatchCard from "../components/WatchCard.jsx";

function Dashboard() {
	const queryClient = useQueryClient();
	const { mutate: createWatch } = useMutate("createWatch", "POST");

	const courses = useGet("getAllCourses");
	const userWatches = useGet("getUserWatches");

	const [showActiveWatches, setShowActiveWatches] = useState(true);

	const activeWatches = userWatches?.data?.data.filter((w) => w.is_active == 1);
	const pastWatches = userWatches?.data?.data.filter((w) => w.is_active == 0);
	const watchesToRender = showActiveWatches ? activeWatches : pastWatches;

	const [date, setDate] = useState(dayjs());
	const formattedDate = date.toISOString().split("T")[0];

	const [fromStartTime, setFromStartTime] = useState("");
	const [toStartTime, setToStartTime] = useState("");

	const handleIntegerConstraint = (setValue) => (e) => {
		const filtered = e.target.value.replace(/[^0-9]/g, "");
		setValue(filtered);
	};

	function formatTimes(timeInput) {
		if (!timeInput) return "";

		let time = parseInt(timeInput, 10) - 2;

		time = String(time).padStart(2, "0");

		return `${time}:00:00`;
	}

	const formattedFromStartTime = formatTimes(fromStartTime);
	const formattedToStartTime = formatTimes(toStartTime);

	const [players, setPlayers] = useState(1);

	const [course, setCourse] = useState();
	const courseId = course?.id;

	const payload = {
		date: formattedDate,
		fromStartTime: formattedFromStartTime,
		toStartTime: formattedToStartTime,
		players: players,
		courseId: courseId,
	};

	const isNotValidCredentials =
		!formattedDate || !formattedFromStartTime || !formattedToStartTime || !players || !courseId;

	function handleCreateWatch(payload) {
		createWatch(payload, {
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ["getUserWatches"] });
				setDate(dayjs());
				setFromStartTime("");
				setToStartTime("");
				setPlayers(1);
				setCourse(null);
				// trigger user feedback
			},
		});
		console.log("klick");
	}

	return (
		<div className="h-screen">
			<Dashboard_header />

			<main className="relative h-[calc(100svh-3.5rem)] top-[3.5rem] flex flex-col lg:flex-row items-center justify-between mx-2 lg:mx-10 gap-2">
				<div className="h-4/5 w-full border border-secondary/50 bg-secondary/10 rounded flex flex-col p-2 gap-4 my-2">
					<p className="text-lg uppercase">Skapa en bevakning</p>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj en dag</p>
						<DatePickerComp callbackFn={setDate} callbackValue={date} />
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj mellan vilka starttider du vill börja</p>
						<div className="flex gap-2 items-center w-full min-w-0">
							{/* ska vara dropdowns egentligen och då behöver vi inte alla constraints */}
							{/* dessutom fungerar bara heltimmar nu, men det är frontends fel */}
							<input
								value={fromStartTime}
								onChange={handleIntegerConstraint(setFromStartTime)}
								maxLength={2}
								type="text"
								placeholder="t.ex 08"
								className="bg-white p-2 rounded border border-secondary/50 min-w-0 w-full"
							/>
							<p className="shrink-0">-</p>
							<input
								value={toStartTime}
								onChange={handleIntegerConstraint(setToStartTime)}
								maxLength={2}
								type="text"
								placeholder="t.ex 11"
								className="bg-white p-2 rounded border border-secondary/50 min-w-0 w-full"
							/>
						</div>
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj antal spelare</p>
						{/* ska vara en dropdown egentligen */}
						<input
							value={players}
							min={1}
							max={4}
							onChange={(e) => setPlayers(e.target.value)}
							type="number"
							placeholder={players}
							className="bg-white p-2 rounded border border-secondary/50 min-w-0 w-full"
						/>
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj bana</p>
						<div className="flex gap-2 items-center justify-center w-full min-w-0">
							{courses.isPending ? (
								<Spinner color="#000" size={16} />
							) : (
								courses.data.data.map((course) => (
									<button
										key={course.id}
										className={`p-2 rounded border border-secondary/50 min-w-0 w-full text-primary ${courseId == course.id ? "bg-secondary/30" : "bg-white"}`}
										onClick={() => setCourse(course)}
									>
										{course.name}
									</button>
								))
							)}
						</div>
					</div>

					<button
						disabled={isNotValidCredentials}
						onClick={() => handleCreateWatch(payload)}
						className="flex justify-center items-center text-sm text-white bg-brand rounded p-2 w-full min-h-10 disabled:opacity-70 mt-auto"
					>
						Skapa bevakning
					</button>
				</div>
				<div className="h-4/5 w-full grid grid-rows-[auto_1fr] flex-col border border-secondary/50 bg-secondary/10 rounded my-2 gap-4 p-2 overflow-hidden">
					<div className="w-full h-8 rounded flex gap-1">
						<button
							onClick={() => setShowActiveWatches(true)}
							className={`w-1/2 h-full rounded text-sm ${showActiveWatches ? "bg-secondary/60" : "bg-white hover:bg-secondary/20"}`}
						>
							Aktiva bevakningar
						</button>
						<button
							onClick={() => setShowActiveWatches(false)}
							className={`w-1/2 h-full rounded text-sm ${!showActiveWatches ? "bg-secondary/60" : "bg-white hover:bg-secondary/20"}`}
						>
							Tidigare bevakningar
						</button>
					</div>

					<div className="flex flex-col gap-4 overflow-auto">
						{userWatches.isPending ? (
							<Spinner color="#000" size={16} />
						) : (
							watchesToRender.map((watch) => <WatchCard key={watch.id} watch={watch} />)
						)}
					</div>
				</div>
			</main>
		</div>
	);
}

export default Dashboard;
