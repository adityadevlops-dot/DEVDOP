import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import * as api from '../api/index'
import { Eye, EyeOff } from 'lucide-react'

export const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuthStore()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setIsLoading(true)

    try {
      const { user, token } = await api.login(identifier, password)
      
      localStorage.setItem('token', token)
      login(user, token)
      
      toast.success('Logged in successfully!')
      const from = location.state?.from?.pathname || '/dashboard'
      navigate(from)
    } catch (error) {
      console.error('[LOGIN] Error:', error)
      const errorMessage = error?.message || 'Login failed. Please check your credentials.'
      setErrors({ form: errorMessage })
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-6 relative">
      <div className="fixed top-0 right-0 w-96 h-96 bg-accent-red/5 rounded-full blur-3xl -z-10" />
      
      <div className="w-full max-w-md">
        <div className="bg-elevated/50 border border-border/50 rounded-2xl p-8 space-y-6 backdrop-blur-sm">
          <div className="space-y-3 text-center">
            <h1 className="text-3xl font-bold text-text-primary">Welcome back</h1>
            <p className="text-text-muted font-light">Sign in to your DEVDOP account</p>
          </div>

          {errors.form && (
            <div className="bg-accent-red/10 border border-accent-red/30 text-accent-red p-4 rounded-lg text-sm">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email or Username"
              type="text"
              placeholder="you@example.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              disabled={isLoading}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-text-muted"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              type="submit"
              isLoading={isLoading}
              className="w-full mt-6"
            >
              Sign in
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-text-muted">Don't have an account? </span>
            <Link to="/register" className="text-accent-red hover:underline font-semibold transition-colors">
              Create one
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
