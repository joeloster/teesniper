import { createContext, useContext } from "react";
import useGet from "../api/useGet.js";

const AuthContext = createContext();

export function AuthContextProvider({ children }) {
	const { data } = useGet("verifyAuth");

	return <AuthContext.Provider value={{ email: data?.email }}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
	return useContext(AuthContext);
}
