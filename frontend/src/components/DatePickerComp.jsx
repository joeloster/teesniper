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
				slotProps={{
					textField: {
						sx: {
							width: "100%",
							"& .MuiPickersOutlinedInput-root": {
								background: "#f3f4f6",
								borderRadius: "16px",
								"& fieldset": {
									border: "none",
								},
								"&:hover fieldset": {
									border: "none",
								},
								"&.Mui-focused fieldset": {
									border: "none",
								},
							},
						},
					},
				}}
			/>
		</LocalizationProvider>
	);
}

export default DatePickerComp;
