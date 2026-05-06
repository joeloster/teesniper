import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import useGet from "../api/useGet.js";
import { AuthContextProvider } from "./AuthContext.jsx";
import Spinner from "../components/Spinner.jsx";

function ProtectedRoutes() {
	const navigate = useNavigate();

	const { isPending, error } = useGet("verifyAuth");

	useEffect(() => {
		if (error) navigate("/");
	}, [error]);

	if (isPending)
		return (
			<div className="flex items-center justify-center h-screen">
				<Spinner color="#000" size={20} />
			</div>
		);
	if (error) return null;

	return (
		<AuthContextProvider>
			<Outlet />
		</AuthContextProvider>
	);
}

export default ProtectedRoutes;
