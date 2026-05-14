import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuthContext } from "../misc/AuthContext.jsx";
import useMutate from "../api/useMutate.js";
import Logout from "../icons/Logout.jsx";
import { BRAND } from "../misc/constants.js";
import { useQueryClient } from "@tanstack/react-query";

function Dashboard_header() {
	const queryClient = useQueryClient();
	const [activeLogout, setActiveLogout] = useState(false);
	const { email } = useAuthContext();
	const navigate = useNavigate();

	const { mutate: logout } = useMutate("logout", "POST", {
		onSuccess: () => {
			queryClient.clear();
			navigate("/");
		},
	});

	useEffect(() => {
		if (activeLogout) {
			setTimeout(() => {
				setActiveLogout(false);
			}, 3000);
		}
	}, [activeLogout]);

	return (
		<div className="flex items-center justify-between py-3 px-5 fixed top-0 z-10 w-full bg-white h-[3.5rem]">
			<a href="/" className="text-2xl tracking-wider text-brand hover:opacity-80">
				{BRAND}
			</a>

			<div className="flex gap-3 lg:gap-5 items-center">
				{activeLogout && (
					<button
						onClick={() => logout()}
						className="text-primary flex items-center gap-1 p-2 shadow rounded-xl"
					>
						<Logout size="18" />
						<p className="text-sm">Logga ut</p>
					</button>
				)}
				<button onClick={() => setActiveLogout((prev) => !prev)} className="text-primary hover:text-primary/80">
					{email.split("@")[0]}
				</button>
			</div>
		</div>
	);
}

export default Dashboard_header;
