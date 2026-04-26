import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import useGet from "../api/useGet.js";

function ProtectedRoutes() {
	const navigate = useNavigate();

	const { isPending, error } = useGet("verifyAuth");

	useEffect(() => {
		if (error) navigate("/");
	}, [error]);

	// skaffa en loader
	if (isPending) return <p>loading</p>;
	if (error) return null;

	return <Outlet />;
}

export default ProtectedRoutes;
