import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

function DatePickerComp({ callbackFn: setDate, callbackValue: date }) {
	return (
		<LocalizationProvider dateAdapter={AdapterDayjs}>
			<DatePicker
				value={date}
				onChange={(v) => setDate(v)}
				sx={{
					width: "100%",
					background: "white",
				}}
			/>
		</LocalizationProvider>
	);
}

export default DatePickerComp;
