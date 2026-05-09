import { useState, useRef, useEffect } from "react";

function Dropdown({ values, value, callback, isTimes, useNameProp }) {
	const [open, setOpen] = useState(false);
	const ref = useRef(null);

	function handleSelect(v) {
		callback(v);
		setOpen(false);
	}

	useEffect(() => {
		function handleClickOutside(e) {
			if (ref.current && !ref.current.contains(e.target)) {
				setOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<div className="relative w-full" ref={ref}>
			<div
				onClick={() => setOpen((prev) => !prev)}
				className="bg-secondary rounded-xl p-2 cursor-pointer select-none"
			>
				{value ?? "- -"}
			</div>
			<div
				className={`absolute top-full mt-1 w-full flex flex-col bg-white border border-secondary/90 rounded-xl shadow-md z-10 overflow-y-auto no-scrollbar transition-all duration-200 ease-in-out ${
					open ? "max-h-38 opacity-100" : "max-h-0 opacity-0 border-none"
				}`}
			>
				{values.map((v, i) => (
					<div
						key={i}
						onClick={() => handleSelect(v)}
						className="p-2 text-sm cursor-pointer bg-white rounded hover:bg-gray-50"
					>
						{isTimes ? v[1] : useNameProp ? v.name : v}
					</div>
				))}
			</div>
		</div>
	);
}

export default Dropdown;
