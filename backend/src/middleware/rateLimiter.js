import rateLimit from 'express-rate-limit'

export const loginLimiter = rateLimit({
<<<<<<< HEAD
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 failed attempts per 15 minutes
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many failed login attempts. Please wait a few minutes and try again.',
  },
})

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 200, // 200 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please slow down and try again shortly.',
  },
=======
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many login attempts, please try again later' },
})

export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
})

export const runCodeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { success: false, message: 'Code execution rate limit exceeded. Max 10 runs per minute.' },
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
})
