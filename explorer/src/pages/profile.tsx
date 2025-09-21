import { useAuth } from '@/context/auth'
import { Link } from '@/router'
import { Container } from '@/components'

const source = import.meta.url

export default function Profile() {
    const { user } = useAuth()

    return (
        <Container source={source}>
            <div className="p-6 space-y-4">
                <div className="border-l-4 border-green-500 pl-4 bg-green-50 p-4 rounded-sm">
                    <h2 className="text-lg font-semibold text-green-800">Protected Route</h2>
                    <p className="text-sm text-green-700">
                        Another protected route. Same pattern as dashboard - requires authentication to access.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-sm border">
                    <h1 className="text-2xl font-bold mb-4">Profile</h1>
                    <div className="space-y-2 mb-6">
                        <p><strong>Name:</strong> {user?.name}</p>
                        <p><strong>Email:</strong> {user?.email}</p>
                    </div>
                    <Link
                        to="/dashboard"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">Route Pattern:</h3>
                    <ul className="space-y-1 text-gray-700">
                        <li>• File: <code>src/pages/profile.tsx</code></li>
                        <li>• Route: <code>/profile</code></li>
                        <li>• Same protection mechanism as <code>/dashboard</code></li>
                        <li>• Easy to add more protected routes by updating the <code>PRIVATE</code> array</li>
                    </ul>
                </div>
            </div>
        </Container>
    )
}