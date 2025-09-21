import { useAuth } from '@/context/auth'
import { Link } from '@/router'

export const Loader = () => 'Route loader'
export const Action = () => 'Route action'
export const Catch = () => <div>Something went wrong...</div>

export const Pending = () => <div>Loading...</div>

export default function Home() {
    const { active, user } = useAuth()

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Home - Generouted Authentication Example</h1>

            {active ? (
                <div>
                    <p>Welcome back, {user?.name}! You are logged in.</p>
                    <div style={{ marginTop: '1rem' }}>
                        <Link
                            to="/dashboard"
                            style={{
                                display: 'inline-block',
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#2563eb',
                                color: 'white',
                                textDecoration: 'none',
                                borderRadius: '6px',
                                marginRight: '1rem'
                            }}
                        >
                            Go to Dashboard
                        </Link>
                        <Link
                            to="/profile"
                            style={{
                                display: 'inline-block',
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#059669',
                                color: 'white',
                                textDecoration: 'none',
                                borderRadius: '6px'
                            }}
                        >
                            View Profile
                        </Link>
                    </div>
                </div>
            ) : (
                <div>
                    <p>Welcome! Please log in to access protected features.</p>
                    <div style={{ marginTop: '1rem' }}>
                        <Link
                            to="/login"
                            style={{
                                display: 'inline-block',
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#2563eb',
                                color: 'white',
                                textDecoration: 'none',
                                borderRadius: '6px',
                                marginRight: '1rem'
                            }}
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            style={{
                                display: 'inline-block',
                                padding: '0.75rem 1.5rem',
                                backgroundColor: '#059669',
                                color: 'white',
                                textDecoration: 'none',
                                borderRadius: '6px'
                            }}
                        >
                            Register
                        </Link>
                    </div>
                </div>
            )}

            <div style={{
                marginTop: '2rem',
                padding: '1rem',
                backgroundColor: '#f3f4f6',
                borderRadius: '6px'
            }}>
                <h3>Authentication Features:</h3>
                <ul style={{ marginTop: '0.5rem' }}>
                    <li>Protected routes (/dashboard, /profile)</li>
                    <li>Public routes (/login, /register)</li>
                    <li>Automatic redirects based on auth state</li>
                    <li>Demo login with demo@example.com / password</li>
                </ul>
            </div>
        </div>
    )
}