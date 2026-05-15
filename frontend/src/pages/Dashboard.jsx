import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import useMutate from "../api/useMutate.js";
import useGet from "../api/useGet.js";
import { TIMEOPTIONS } from "../misc/constants.js";
import Dashboard_header from "../components/Dashboard_header.jsx";
import DatePickerComp from "../components/DatePickerComp.jsx";
import Spinner from "../components/Spinner.jsx";
import WatchCard from "../components/WatchCard.jsx";
import Dropdown from "../components/Dropdown.jsx";
import Calendar from "../icons/Calendar.jsx";
import { createWatchFeedbackMessage } from "../misc/createWatchFeedbackMessage.jsx";

function Dashboard() {
	const queryClient = useQueryClient();
	const { mutate: createWatch } = useMutate("createWatch", "POST");
	const userWatches = useGet("getUserWatches");
	const clubs = useGet("getClubs");

	const [club, setClub] = useState(null);
	const coursesByClub = useGet(`getCoursesByClub/${club?.id}`, { enabled: !!club }, [club?.id]);

	const [showActiveWatches, setShowActiveWatches] = useState(true);

	const activeWatches = userWatches?.data?.data.filter((w) => w.is_active == 1);
	const pastWatches = userWatches?.data?.data.filter((w) => w.is_active == 0);
	const watchesToRender = showActiveWatches ? activeWatches : pastWatches;

	const [date, setDate] = useState(dayjs());
	const formattedDate = date.format("YYYY-MM-DD");

	function formatTimes(timeInput) {
		const devided = timeInput[1].split(".");

		let hours = parseInt(devided[0]) - 2;

		hours = String(hours).padStart(2, "0");

		const minutes = devided[1];

		return `${hours}:${minutes}:00`;
	}

	const [fromStartTime, setFromStartTime] = useState(["0", "04.00"]);
	const [toStartTime, setToStartTime] = useState(["36", "22.00"]);

	const fromStartTimeOptions = Object.entries(TIMEOPTIONS).slice(0, Number(toStartTime[0]));
	const toStartTimeOptions = Object.entries(TIMEOPTIONS).slice(Number(fromStartTime[0]) + 1);

	const formattedFromStartTime = formatTimes(fromStartTime) ?? "";
	const formattedToStartTime = formatTimes(toStartTime) ?? "";

	const [players, setPlayers] = useState(1);

	const [course, setCourse] = useState(null);
	const courseId = course?.id;

	const payload = {
		date: formattedDate,
		fromStartTime: formattedFromStartTime,
		toStartTime: formattedToStartTime,
		players: players,
		courseId: courseId,
	};

	const [tryCreateMessage, setTryCreateMessage] = useState(false);
	function handleCreateWatch(payload) {
		createWatch(payload, {
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ["getUserWatches"] });
				setDate(dayjs());
				setFromStartTime(["0", "06.00"]);
				setToStartTime(["33", "22.00"]);
				setPlayers(1);
				setCourse(null);
				setClub(null);
				setTryCreateMessage("successful");
			},
			onError: (error) => {
				if (error?.status === 429) {
					setTryCreateMessage("ratelimit");
				} else {
					setTryCreateMessage("unsuccessful");
				}
				setDate(dayjs());
				setFromStartTime(["0", "06.00"]);
				setToStartTime(["33", "22.00"]);
				setPlayers(1);
				setCourse(null);
				setClub(null);
			},
		});
	}

	useEffect(() => {
		if (tryCreateMessage === "") return;
		const timeout = setTimeout(() => {
			setTryCreateMessage("");
		}, 2000);

		return () => clearTimeout(timeout);
	}, [tryCreateMessage]);

	const isNotValidCredentials =
		!formattedDate || !formattedFromStartTime || !formattedToStartTime || !players || !courseId;

	const [activeTab, setActiveTab] = useState(0);

	return (
		<div className="h-svh w-svw">
			<Dashboard_header />

			<main className="relative h-[calc(100svh-3.5rem)] top-[3.5rem] flex flex-col lg:flex-row items-center justify-between mx-2 lg:mx-10 gap-2">
				<div className="flex w-full gap-1 lg:hidden mt-4 px-2">
					<button
						onClick={() => setActiveTab(0)}
						className={`w-1/2 p-2 text-sm rounded-xl ${activeTab === 0 ? "bg-secondary" : "bg-white"}`}
					>
						Skapa bevakning
					</button>
					<button
						onClick={() => setActiveTab(1)}
						className={`w-1/2 p-2 text-sm rounded-xl ${activeTab === 1 ? "bg-secondary" : "bg-white"}`}
					>
						Bevakningar
					</button>
				</div>
				<div
					className={`w-full p-2 gap-2 my-2 flex flex-col lg:h-4/5 ${
						activeTab !== 0 ? "hidden lg:flex" : "flex h-full"
					}`}
				>
					<p className="hidden lg:block px-2 text-primary">Skapa en bevakning</p>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj en dag</p>
						<DatePickerComp callbackFn={setDate} callbackValue={date} />
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj mellan vilka starttider du vill börja</p>
						<div className="flex gap-2 items-center w-full min-w-0">
							<Dropdown
								values={fromStartTimeOptions}
								value={fromStartTime[1]}
								callback={setFromStartTime}
								isTimes
							/>
							<p className="shrink-0">-</p>
							<Dropdown
								values={toStartTimeOptions}
								value={toStartTime[1]}
								callback={setToStartTime}
								isTimes
							/>
						</div>
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj antal spelare</p>

						<Dropdown values={[1, 2, 3, 4]} value={players} callback={setPlayers} />
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj klubb</p>
						{clubs.isPending ? (
							<Spinner color="#000" size={16} />
						) : (
							<Dropdown values={clubs.data.data} value={club?.name} callback={setClub} useNameProp />
						)}
					</div>

					<div className="flex flex-col gap-2 w-full p-2 rounded">
						<p className="text-primary text-sm">Välj bana</p>
						<div className="flex gap-2 w-full min-w-0">
							{coursesByClub.isPending ? (
								<p className="text-brand text-xs">Välj klubb först</p>
							) : (
								<Dropdown
									values={coursesByClub.data.data}
									value={course?.name}
									callback={setCourse}
									useNameProp
								/>
							)}
						</div>
					</div>

					<div className="mt-auto w-full flex flex-col gap-2">
						{createWatchFeedbackMessage[tryCreateMessage]}
						<button
							disabled={isNotValidCredentials}
							onClick={() => handleCreateWatch(payload)}
							className="flex justify-center items-center text-sm text-white bg-brand rounded-xl p-2 w-full min-h-10 disabled:opacity-70 mt-auto"
						>
							Skapa bevakning
						</button>
					</div>
				</div>
				<div
					className={`w-full my-2 p-2 overflow-hidden ${activeTab !== 1 ? "hidden lg:grid lg:grid-rows-[auto_1fr] lg:h-4/5 lg:gap-4" : "h-full grid grid-rows-[auto_1fr] gap-4"}`}
				>
					<div className="w-full h-9 rounded flex gap-1">
						<button
							onClick={() => setShowActiveWatches(true)}
							className={`w-1/2 h-full rounded-xl text-sm ${showActiveWatches ? "bg-secondary" : "bg-white"}`}
						>
							Aktiva bevakningar
						</button>
						<button
							onClick={() => setShowActiveWatches(false)}
							className={`w-1/2 h-full rounded-xl text-sm ${!showActiveWatches ? "bg-secondary" : "bg-white"}`}
						>
							Tidigare bevakningar
						</button>
					</div>

					<div
						className={`flex flex-col gap-4 overflow-auto ${userWatches.isPending || (watchesToRender.length == 0 && "items-center justify-center")}`}
					>
						{userWatches.isPending ? (
							<Spinner color="#000" size={16} />
						) : watchesToRender.length == 0 ? (
							<div className="flex flex-col items-center gap-2 text-primary/70">
								<Calendar size="30" />
								<p className="text-xs">Här va det tomt</p>
							</div>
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
