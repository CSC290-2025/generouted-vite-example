import { useState } from 'react'
import { useAuth } from '@/context/auth'
import { useNavigate, Link } from '@/router'
import { Container } from '@/components'

const source = import.meta.url

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            await login(email, password)
            navigate('/dashboard')
        } catch (err) {
            setError('Invalid credentials. Try demo@example.com / password')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container source={source}>
            <div className="p-6 space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-4 rounded-sm">
                    <h2 className="text-lg font-semibold text-blue-800">Public Route</h2>
                    <p className="text-sm text-blue-700">
                        This page is accessible to non-authenticated users. If you're already logged in and try to access <code>/login</code>, you'll be redirected to <code>/dashboard</code>.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-sm border">
                    <h1 className="text-2xl font-bold mb-6">Login</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {error && (
                            <div className="text-red-600 text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                                loading
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <p className="mt-4 text-center text-sm">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="text-blue-600 hover:underline"
                        >
                            Register
                        </Link>
                    </p>

                    <div className="mt-6 p-4 bg-gray-100 rounded-md text-sm">
                        <strong>Demo credentials:</strong><br />
                        Email: demo@example.com<br />
                        Password: password
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">File Structure:</h3>
                    <ul className="space-y-1 text-gray-700">
                        <li>• File: <code>src/pages/login.tsx</code></li>
                        <li>• Route: <code>/login</code></li>
                        <li>• Pattern: Public route (in <code>PUBLIC</code> array)</li>
                        <li>• Behavior: Redirects authenticated users to <code>/dashboard</code></li>
                    </ul>
                </div>
            </div>
        </Container>
    )
}