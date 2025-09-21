import { useAuth } from '@/context/auth'
import { Link } from '@/router'
import { Container } from '@/components'

const source = import.meta.url

export default function Dashboard() {
    const { user, logout } = useAuth()

    return (
        <Container source={source}>
            <div className="p-6 space-y-4">
                <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-4 rounded-sm">
                    <h2 className="text-lg font-semibold text-green-800">Protected Route</h2>
                    <p className="text-sm text-green-700">
                        This page is only accessible to authenticated users. If you try to access <code>/dashboard</code> while logged out, you'll be redirected to <code>/login</code>.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-sm border">
                    <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                    <p className="mb-4">Welcome back, {user?.name}!</p>
                    <div className="space-y-2">
                        <p><strong>Email:</strong> {user?.email}</p>
                        <div className="flex space-x-4 mt-4">
                            <Link
                                to="/profile"
                                className="px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700"
                            >
                                Go to Profile
                            </Link>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-600 text-white rounded-sm hover:bg-red-700"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">How this works:</h3>
                    <ul className="space-y-1 text-gray-700">
                        <li>• File: <code>src/pages/dashboard.tsx</code></li>
                        <li>• Route: <code>/dashboard</code></li>
                        <li>• Protection: Defined in <code>PRIVATE</code> array in <code>redirects.tsx</code></li>
                        <li>• Behavior: Redirects to <code>/login</code> if not authenticated</li>
                    </ul>
                </div>
            </div>
        </Container>
    )
}