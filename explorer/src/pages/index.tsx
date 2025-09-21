import { useAuth } from '@/context/auth'
import { Link } from '@/router'
import { Container } from '@/components'

const source = import.meta.url

export default function Home() {
    const { active, user, login, logout } = useAuth()

    const handleQuickLogin = async () => {
        try {
            await login('demo@example.com', 'password')
        } catch (err) {
            console.error('Login failed:', err)
        }
    }

    return (
        <Container source={source}>
            <div className="p-6 space-y-4">
                <div className="border-l-4 border-gray-500 pl-4 bg-gray-50 p-4 rounded-sm">
                    <h2 className="text-lg font-semibold text-gray-800">Neutral Route</h2>
                    <p className="text-sm text-gray-700">
                        This page is accessible to everyone. Use it to test the authentication flow and see how route protection works.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-sm border">
                    <h1 className="text-2xl font-bold mb-4">Authentication Explorer Demo</h1>

                    {active ? (
                        <div className="space-y-4">
                            <div className="p-4 bg-green-50 border border-green-200 rounded-sm">
                                <p className="text-green-800"><strong>You are logged in as {user?.name}</strong></p>
                                <p className="text-sm text-green-700 mt-1">
                                    Now you can access protected routes like <code>/dashboard</code> and <code>/profile</code>
                                </p>
                            </div>

                            <div className="space-x-4">
                                <Link
                                    to="/dashboard"
                                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700"
                                >
                                    Go to Dashboard
                                </Link>
                                <Link
                                    to="/profile"
                                    className="inline-block px-4 py-2 bg-green-600 text-white rounded-sm hover:bg-green-700"
                                >
                                    View Profile
                                </Link>
                                <button
                                    onClick={logout}
                                    className="px-4 py-2 bg-red-600 text-white rounded-sm hover:bg-red-700"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 border border-blue-200 rounded-sm">
                                <p className="text-blue-800"><strong>You are not logged in</strong></p>
                                <p className="text-sm text-blue-700 mt-1">
                                    Try accessing <code>/dashboard</code> - you'll be redirected to <code>/login</code>
                                </p>
                            </div>

                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-sm">
                                <h3 className="font-semibold text-yellow-800 mb-2">Quick Demo</h3>
                                <p className="text-sm text-yellow-700 mb-3">
                                    Click below to instantly log in with demo credentials and see the authentication flow:
                                </p>
                                <button
                                    onClick={handleQuickLogin}
                                    className="px-4 py-2 bg-yellow-600 text-white rounded-sm hover:bg-yellow-700 mr-4"
                                >
                                    Quick Login (demo@example.com)
                                </button>
                                <span className="text-sm text-yellow-600">
                                    Or use the <Link to="/login" className="underline">login form</Link>
                                </span>
                            </div>

                            <div className="space-x-4">
                                <Link
                                    to="/login"
                                    className="inline-block px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700"
                                >
                                    Go to Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="inline-block px-4 py-2 bg-green-600 text-white rounded-sm hover:bg-green-700"
                                >
                                    Go to Register
                                </Link>
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">How to test the authentication flow:</h3>
                    <ol className="space-y-1 text-gray-700 list-decimal list-inside">
                        <li>Click "Quick Login" above or go to <code>/login</code></li>
                        <li>Once logged in, notice how the header shows "Logged in as ...."</li>
                        <li>Try accessing <code>/dashboard</code> - it works!</li>
                        <li>Try clicking on <code>/login</code> in the sidebar - you'll be redirected to <code>/dashboard</code></li>
                        <li>Click "Logout" and try accessing <code>/dashboard</code> again - you'll be redirected to <code>/login</code></li>
                    </ol>
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">File Structure Impact:</h3>
                    <ul className="space-y-1 text-gray-700">
                        <li>• <code>src/pages/index.tsx</code> → <code>/</code> (neutral route)</li>
                        <li>• <code>src/pages/login.tsx</code> → <code>/login</code> (public route)</li>
                        <li>• <code>src/pages/register.tsx</code> → <code>/register</code> (public route)</li>
                        <li>• <code>src/pages/dashboard.tsx</code> → <code>/dashboard</code> (protected route)</li>
                        <li>• <code>src/pages/profile.tsx</code> → <code>/profile</code> (protected route)</li>
                    </ul>
                </div>
            </div>
        </Container>
    )
}