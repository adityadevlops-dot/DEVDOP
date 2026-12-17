import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,30}$/

export const register = async (req, res, next) => {
  try {
    const rawUsername = typeof req.body.username === 'string' ? req.body.username.trim() : ''
    const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim() : ''
    const password = typeof req.body.password === 'string' ? req.body.password : ''

    const errors = {}

    if (!rawUsername) {
      errors.username = 'Username is required'
    } else if (rawUsername.length < 3) {
      errors.username = 'Username must be at least 3 characters long'
    } else if (rawUsername.length > 30) {
      errors.username = 'Username must be 30 characters or less'
    } else if (!/^[a-zA-Z0-9_-]{3,30}$/.test(rawUsername)) {
      errors.username = 'Username can only contain letters, numbers, underscores (_), and hyphens (-)'
    }

    if (!rawEmail) {
      errors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail)) {
      errors.email = 'Please enter a valid email address (e.g., name@gmail.com)'
    }

    if (!password) {
      errors.password = 'Password is required'
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long'
    }

    if (Object.keys(errors).length > 0) {
      const firstField = Object.keys(errors)[0]
      return res.status(400).json({
        success: false,
        field: firstField,
        message: errors[firstField],
        errors,
      })
    }

    const normalizedUsername = rawUsername.toLowerCase()
    const normalizedEmail = rawEmail.toLowerCase()

    const existingEmail = await User.findOne({ email: normalizedEmail })
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        field: 'email',
        message: 'An account with this email is already registered. Try signing in instead.',
        errors: { email: 'An account with this email is already registered' },
      })
    }

    const existingUsername = await User.findOne({ username: normalizedUsername })
    if (existingUsername) {
      return res.status(409).json({
        success: false,
        field: 'username',
        message: 'This username is already taken. Please choose another.',
        errors: { username: 'This username is already taken' },
      })
    }

    const user = new User({
      username: normalizedUsername,
      email: normalizedEmail,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(normalizedUsername)}`,
    })

    await user.save()

    const token = generateToken(user._id, user.username)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { user: user.toJSON(), token },
    })
  } catch (error) {
    next(error)
  }
}

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Username and password required' 
      })
    }

    const user = await User.findOne({
      $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }],
    })

    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid credentials' 
      })
    }

    const isPasswordValid = await user.comparePassword(password)

    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid credentials' 
      })
    }

    const token = generateToken(user._id, user.username)

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: user.toJSON(),
        token,
      },
    })
  } catch (error) {
    next(error)
  }
}

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId)

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    res.json({
      success: true,
      data: {
        user: user.toJSON(),
      },
    })
  } catch (error) {
    next(error)
  }
}
