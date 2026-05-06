import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useMutate from "../api/useMutate.js";
import { isValidEmail, isValidPassword } from "../misc/credentials_validation.js";
import PasswordShow from "../icons/PasswordShow.jsx";
import PasswordHide from "../icons/PasswordHide.jsx";
import Spinner from "./Spinner.jsx";

function LoginPanel() {
	const [createAccount, setCreateAccount] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const isValidCredentials = isValidEmail(email) && isValidPassword(password);

	const navigate = useNavigate();
	const endpoint = createAccount ? "register" : "login";

	const { mutate, isPending } = useMutate(endpoint, "POST", {
		onSuccess: (data) => {
			navigate("/dashboard");
		},
		onError: (error) => {
			console.log(error);
		},
	});

	function handleCredentials(email, password) {
		mutate({ email, password });
	}

	const buttonContent = isPending ? <Spinner color="white" size={16} /> : createAccount ? "Skapa konto" : "Logga in";

	return (
		<div className="flex flex-col gap-8 px-14 w-full md:w-120">
			<div className="flex flex-col gap-1">
				<p className="font-bold text-2xl text-primary">
					{createAccount ? "Skapa ditt konto" : "Välkommen tillbaka"}
				</p>
				<p className="text-secondary text-sm">
					{createAccount
						? "Skapa ett konto och gör din första bevakning"
						: "Logga in och kolla till dina bevakningar"}
				</p>
			</div>
			<div className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<p className="text-sm">Email</p>
					<input
						type="text"
						placeholder="du@exempel.com"
						className="px-2 text-sm border border-gray-300 rounded-lg p-1.5 w-full"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						onKeyDown={(e) => {
							if (e.key == "Enter" && isValidCredentials) {
								handleCredentials(email, password);
							}
						}}
					/>
				</div>

				<div className="flex flex-col gap-1">
					<p className="text-sm">Lösenord</p>
					<p className="text-secondary text-xs">Minst 8 tecken varav minst en stor bokstav och en siffra</p>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							placeholder="Du123"
							className="px-2 text-sm border border-gray-300 rounded-lg p-1.5 w-full"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							onKeyDown={(e) => {
								if (e.key == "Enter" && isValidCredentials) {
									handleCredentials(email, password);
								}
							}}
						/>
						<button
							onClick={() => setShowPassword((prev) => !prev)}
							className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
						>
							{showPassword ? <PasswordHide size="16" /> : <PasswordShow size="16" />}
						</button>
					</div>
				</div>

				<button
					disabled={!isValidCredentials}
					onClick={() => handleCredentials(email, password)}
					className="flex justify-center items-center text-sm text-white bg-brand rounded-lg p-2 w-full min-h-10 disabled:opacity-70"
				>
					{buttonContent}
				</button>
			</div>
			<button
				onClick={() => setCreateAccount((prev) => !prev)}
				className="text-sm text-secondary hover:text-primary"
			>
				{createAccount ? "Har du redan ett konto? Logga in" : "Har du inget konto? Skapa ett nu"}
			</button>
		</div>
	);
}

export default LoginPanel;
