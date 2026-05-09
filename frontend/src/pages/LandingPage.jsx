import { useRef } from "react";
import ChevronDown from "../icons/ChevronDown.jsx";
import LoginPanel from "../components/LoginPanel.jsx";

function LandingPage() {
	const loginRef = useRef(null);

	return (
		<div className="h-svh">
			<div className="h-svh w-full flex flex-col items-center justify-center">
				<div className="mt-auto flex flex-col items-center gap-2 px-4">
					<p className="text-brand text-4xl tracking-wider">GolfWatch</p>
					<p className="text-primary text-xl text-center">
						Bevaka starttider på dina favorit klubbar - missa aldrig en tid
					</p>
					<p className="text-primary text-xs text-center mt-4">
						v1.1 - Trockshammar GK, Mälarö GK, Salems GK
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
			<div ref={loginRef} className="h-svh w-full flex items-center justify-center">
				<LoginPanel />
			</div>
		</div>
	);
}

export default LandingPage;
