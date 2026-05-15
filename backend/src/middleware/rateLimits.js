import { rateLimit, ipKeyGenerator } from "express-rate-limit";

export const rateLimiterRegister = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 10,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"]),
});

export const rateLimitLogin = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 10,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"]),
});

export const rateLimitCreateWatchMinute = rateLimit({
	windowMs: 60 * 1000,
	limit: 8,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"]),
});

export const rateLimitCreateWatchHour = rateLimit({
	windowMs: 60 * 60 * 1000,
	limit: 30,
	keyGenerator: (req) => ipKeyGenerator(req.headers["cf-connecting-ip"]),
});
