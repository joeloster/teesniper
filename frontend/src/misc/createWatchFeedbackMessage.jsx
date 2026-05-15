import Check from "../icons/Check.jsx";
import X from "../icons/X.jsx";

export const createWatchFeedbackMessage = {
	successful: (
		<div className={`flex items-center gap-4 p-2 border border-secondary rounded-xl`}>
			<div className="bg-green-300 h-6 w-6 rounded-full text-white flex justify-center items-center">
				<Check />
			</div>
			<p className="text-primary text-sm">Bevakninng skapad</p>
		</div>
	),
	unsuccessful: (
		<div className={`flex items-center gap-4 p-2 border border-secondary rounded-xl`}>
			<div className="bg-red-300 h-6 w-6 rounded-full text-white flex justify-center items-center">
				<X />
			</div>
			<p className="text-primary text-sm">Något gick fel när du skapade en bevakning</p>
		</div>
	),
	ratelimit: (
		<div className={`flex items-center gap-4 p-2 border border-secondary rounded-xl`}>
			<div className="bg-red-300 h-6 w-6 rounded-full text-white flex justify-center items-center">
				<X />
			</div>
			<p className="text-primary text-sm">För många bevakningar, försök igen om några minuter</p>
		</div>
	),
};
