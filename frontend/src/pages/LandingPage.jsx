import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ChevronDown from "../icons/ChevronDown.jsx";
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

	return (
		<div className="h-svh">
			<div
				className="h-svh w-full flex flex-col items-center justify-center"
				style={{ background: "linear-gradient(to bottom, white 0%, #aed0ff 50%, white 100%)" }}
			>
				<div className="mt-auto hidden lg:block">
					<div className="flex flex-col">
						<svg width="100%" height="4">
							<line
								x1="0"
								y1="2"
								x2="100%"
								y2="2"
								stroke="#99a1af"
								strokeWidth="2"
								strokeDasharray="15 10"
							/>
						</svg>

						<div className="flex px-15 -my-13">
							<div
								style={{
									borderLeft: "2px dashed #99a1af",
									borderImage:
										"repeating-linear-gradient(#99a1af 0, #99a1af 15px, transparent 0, transparent 25px) 1",
								}}
							/>

							<div className="flex flex-col items-center gap-2 p-46">
								<p className="text-brand text-6xl tracking-wider font-semibold">{BRAND}</p>
								<p className="text-primary text-xs lg:text-lg tracking-wider text-center">
									Bevaka starttider på dina favorit klubbar - missa aldrig en tid igen
								</p>
							</div>

							<div
								style={{
									borderLeft: "2px dashed #99a1af",
									borderImage:
										"repeating-linear-gradient(#99a1af 0, #99a1af 15px, transparent 0, transparent 25px) 1",
								}}
							/>
						</div>

						<svg width="100%" height="4">
							<line
								x1="0"
								y1="2"
								x2="100%"
								y2="2"
								stroke="#99a1af"
								strokeWidth="2"
								strokeDasharray="15 10"
							/>
						</svg>
					</div>
				</div>
				<div className="mt-auto h-svh w-full flex flex-col items-center justify-center gap-2 lg:hidden px-6">
					<p className="text-brand text-6xl tracking-wider font-semibold">{BRAND}</p>
					<p className="text-primary text-xs lg:text-lg tracking-wider text-center">
						Bevaka starttider på dina favorit klubbar - missa aldrig en tid igen
					</p>
				</div>
				<button
					className="mb-6 mt-auto flex flex-col items-center text-primary animate-bounce opacity-70 hover:opacity-100"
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
