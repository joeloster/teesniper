import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useMutate from "../api/useMutate.js";
import { isValidEmail, isValidPassword } from "../misc/credentialsValidation.js";
import PasswordShow from "../icons/PasswordShow.jsx";
import PasswordHide from "../icons/PasswordHide.jsx";
import Spinner from "./Spinner.jsx";

function LoginPanel() {
	const [createAccount, setCreateAccount] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showEmailRequired, setShowEmailRequired] = useState(false);
	const [showPasswordRequired, setShowPasswordRequired] = useState(false);
	const [showEmailRequirement, setShowEmailRequirement] = useState(false);
	const [showPasswordRequirement, setShowPasswordRequirement] = useState(false);
	const [showWrongCredentials, setShowWrongCredentials] = useState(false);
	// när någon har varit sann och en annan blir det, sätt den förra falsk

	const navigate = useNavigate();
	const endpoint = createAccount ? "register" : "login";

	const { mutate, isPending } = useMutate(endpoint, "POST", {
		onSuccess: (data) => {
			navigate("/dashboard");
		},
		onError: (error) => {
			if (!email) {
				setShowEmailRequired(true);
			} else if (!isValidEmail(email)) {
				setShowEmailRequirement(true);
			}
			if (!password) {
				setShowPasswordRequired(true);
				return;
			} else if (!isValidPassword(password)) {
				setShowPasswordRequirement(true);
				return;
			}
			setShowWrongCredentials(true);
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
				<p className="text-primary/80 text-sm">
					{createAccount
						? "Skapa ett konto och gör din första bevakning"
						: "Logga in och kolla till dina bevakningar"}
				</p>
			</div>
			<div className="flex flex-col gap-4">
				<div className="flex flex-col gap-1">
					<p className="text-sm text-primary">Email</p>
					<input
						type="text"
						placeholder="du@exempel.com"
						className={`px-2 text-sm border ${showEmailRequired || showEmailRequirement ? "border-red-800" : "border-gray-300"} rounded-lg p-1.5 w-full`}
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						onKeyDown={(e) => {
							if (e.key == "Enter" && isValidCredentials) {
								handleCredentials(email, password);
							}
						}}
					/>
				</div>

				{showEmailRequired && <p className="text-xs text-red-800">Du behöver en emailadress</p>}

				{showEmailRequirement && (
					<div className="flex gap-2 items-center">
						<div className="h-1 w-1 rounded-full bg-primary/80"></div>
						<p className="text-xs text-primary/80">På formatet - du@exempel.com</p>
					</div>
				)}

				<div className="flex flex-col gap-1">
					<p className="text-sm text-primary">Lösenord</p>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							placeholder="Du123"
							className={`px-2 text-sm border ${showPasswordRequired || showPasswordRequirement ? "border-red-800" : "border-gray-300"} rounded-lg p-1.5 w-full`}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							onKeyDown={(e) => {
								if (e.key == "Enter") {
									handleCredentials(email, password);
								}
							}}
						/>
						<button
							onClick={() => setShowPassword((prev) => !prev)}
							className="absolute right-2 top-1/2 -translate-y-1/2 text-primary/80 hover:text-primary"
						>
							{showPassword ? <PasswordHide size="16" /> : <PasswordShow size="16" />}
						</button>
					</div>
				</div>

				{showPasswordRequired && <p className="text-xs text-red-800">Du behöver ett lösenord</p>}

				{showPasswordRequirement && (
					<div className="flex flex-col gap-2 text-primary/80 text-xs">
						<div className="flex gap-2 items-center">
							<div className="h-1 w-1 rounded-full bg-primary/80"></div>
							<p>Minst 8 tecken</p>
						</div>
						<div className="flex gap-2 items-center">
							<div className="h-1 w-1 rounded-full bg-primary/80"></div>
							<p>Minst en stor bokstav</p>
						</div>
						<div className="flex gap-2 items-center">
							<div className="h-1 w-1 rounded-full bg-primary/80"></div>
							<p>Minst 1 siffra</p>
						</div>
					</div>
				)}
				{showWrongCredentials && <p className="text-xs text-red-800">Fel email / lösenord</p>}
				<button
					onClick={() => handleCredentials(email, password)}
					className="flex justify-center items-center text-sm text-white bg-brand rounded-lg p-2 w-full min-h-10"
				>
					{buttonContent}
				</button>
			</div>
			<button
				onClick={() => setCreateAccount((prev) => !prev)}
				className="text-sm text-primary/80 hover:text-primary"
			>
				{createAccount ? "Har du redan ett konto? Logga in" : "Har du inget konto? Skapa ett nu"}
			</button>
		</div>
	);
}

export default LoginPanel;
