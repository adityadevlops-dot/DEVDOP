export const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.message)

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

  res.status(statusCode).json({
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? err : {},
  })
}
