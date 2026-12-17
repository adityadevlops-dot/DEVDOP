import env from '../config/env.js'

export const errorHandler = (err, req, res, next) => {
  const isDev = env.NODE_ENV !== 'production'
  console.error(`❌ [ERROR] ${req.method} ${req.originalUrl}:`, err.message || err)

<<<<<<< HEAD
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = {}
    Object.keys(err.errors || {}).forEach((key) => {
      errors[key] = err.errors[key].message
    })
    const firstMessage = Object.values(errors)[0] || 'Validation failed'
    return res.status(400).json({
      success: false,
      message: firstMessage,
      errors,
    })
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || err.keyValue || {})[0] || 'field'
    const message =
      field === 'email'
        ? 'An account with this email is already registered'
        : field === 'username'
        ? 'This username is already taken'
        : `${field} already exists`
    return res.status(409).json({
      success: false,
      field,
      message,
    })
  }

  // Mongoose invalid ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid identifier format',
    })
  }

  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal server error'
=======
  // Mongoose ValidationError
  if (err.name === 'ValidationError') {
    const fields = Object.keys(err.errors || {}).reduce((acc, key) => {
      acc[key] = err.errors[key].message
      return acc
    }, {})
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: fields,
    })
  }
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid format for field '${err.path}'`,
    })
  }

  // Mongo duplicate key (11000)
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Resource already exists',
    })
  }

  const statusCode = err.statusCode || err.status || 500
  const userMessage = statusCode === 500 && !isDev ? 'Internal server error' : (err.message || 'Server Error')

  return res.status(statusCode).json({
    success: false,
    message: userMessage,
    ...(isDev && { stack: err.stack }),
  })
}
