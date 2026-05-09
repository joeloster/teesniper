import { useQuery } from "@tanstack/react-query";
import fetcher from "./fetcher.js";

function useGet(endpoint, options = {}, key = []) {
	return useQuery({
		queryKey: [endpoint, ...key],
		queryFn: async () => {
			const { ok, data } = await fetcher(endpoint);
			if (!ok) throw new Error(`Failed to fetch at endpoint: ${endpoint}`);
			return data;
		},
		...options,
	});
}

export default useGet;
