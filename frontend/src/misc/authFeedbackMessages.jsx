export const authFeedbackMessages = {
	emailRequired: <p className="text-xs text-red-800">Du behöver en emailadress</p>,
	passwordRequired: <p className="text-xs text-red-800">Du behöver ett lösenord</p>,
	emailRequirement: (
		<div className="flex gap-2 items-center">
			<div className="h-1 w-1 rounded-full bg-primary/80"></div>
			<p className="text-xs text-primary/80">Email på formatet - du@exempel.com</p>
		</div>
	),
	passwordRequirement: (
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
	),
	wrongCredentials: <p className="text-xs text-red-800">Fel email / lösenord</p>,
	rateLimited: <p className="text-xs text-red-800">För många försök. Försök igen om 15 minuter</p>,
};
