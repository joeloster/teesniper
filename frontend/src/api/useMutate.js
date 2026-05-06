import { useMutation } from "@tanstack/react-query";
import fetcher from "./fetcher.js";

function useMutate(endpoint, method, options = {}) {
	return useMutation({
		mutationFn: async (body) => {
			const { ok, data } = await fetcher(endpoint, method, body);
			if (!ok) throw new Error(`Failed to fetch at endpoint: ${endpoint}`);
			return data;
		},
		...options,
	});
}

export default useMutate;

// const { mutate, isPending } = useMutate("users", "POST");

// body --> mutate({email: snjqskqd, password: wdkbwjdbwk})

// params --> mutate() och skicka med värde i endpoint som param

// om används i samma fil, maskera dom: const { mutate: createWatch } = useMutate("/createWatch", "POST")
