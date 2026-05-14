import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChevronDown from "../icons/ChevronDown.jsx";
import ArrowRight from "../icons/ArrowRight.jsx";
import LoginPanel from "../components/LoginPanel.jsx";
import { BRAND } from "../misc/constants.js";
import useGet from "../api/useGet.js";

function LandingPage() {
	const loginRef = useRef(null);
	const navigate = useNavigate();
	const { data } = useGet("verifyAuth", {
		onSuccess: () => navigate("/dashboard"),
	});

	useEffect(() => {
		if (data) navigate("/dashboard");
	}, [data]);

	const [isSmallScreen, setIsSmallScreen] = useState(false);
	const [isMidScreen, setIsMidScreen] = useState(false);
	const smallScreen = 500;
	const midScreen = 1120;

	useEffect(() => {
		const handleResize = () => {
			setIsSmallScreen(window.innerWidth < smallScreen);
			setIsMidScreen(window.innerWidth >= smallScreen && window.innerWidth < midScreen);
		};

		handleResize();

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const styles = isSmallScreen
		? {
				backgroundImage: "url(/bgmobile.png)",
				height: "100vh",
				backgroundSize: "cover",
			}
		: isMidScreen
			? { background: "linear-gradient(to bottom, white 0%, #aed0ff 50%, white 100%)" }
			: {
					backgroundImage: "url(/bgdesktop.png)",
					height: "100vh",
					backgroundSize: "cover",
				};

	return (
		<div className="h-svh">
			<div className="h-svh w-full flex flex-col" style={styles}>
				{isSmallScreen || isMidScreen ? (
					<div className="mt-auto h-svh w-full flex flex-col items-center justify-center gap-2 px-6">
						<p className="text-brand text-6xl tracking-wider font-semibold">{BRAND}</p>
						<p className="text-primary text-sm lg:text-lg tracking-wider text-center">
							Bevaka starttider på dina favoritklubbar - missa aldrig en tid igen
						</p>
					</div>
				) : (
					<div className="flex flex-col gap-2 p-16 pt-34">
						<p className="text-brand text-7xl tracking-wider font-semibold">{BRAND}</p>
						<p className="text-primary text-xs lg:text-lg tracking-wider">
							Bevaka starttider på dina favoritklubbar - missa aldrig en tid igen
						</p>
						<button
							className="w-fit text-brand/80 text-sm flex gap-1 items-center mt-4"
							onClick={() => loginRef.current.scrollIntoView({ behavior: "smooth" })}
						>
							<p>Kom igång nu</p>
							<ArrowRight size="16" />
						</button>
					</div>
				)}

				<button
					className="pb-6 mt-auto flex flex-col items-center text-primary animate-bounce opacity-70 hover:opacity-100"
					onClick={() => loginRef.current.scrollIntoView({ behavior: "smooth" })}
				>
					<p>Logga in</p>
					<ChevronDown size="18" />
				</button>
			</div>
			<div ref={loginRef} className="h-svh w-full flex items-center justify-center bg-white">
				<LoginPanel />
			</div>
		</div>
	);
}

export default LandingPage;
