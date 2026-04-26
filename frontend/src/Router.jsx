import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import ProtectedRoutes from "./misc/ProtectedRoutes.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function Router() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<LandingPage />} />
				<Route element={<ProtectedRoutes />}>
					<Route path="/dashboard" element={<Dashboard />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default Router;
