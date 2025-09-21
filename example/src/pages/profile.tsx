import { useAuth } from '../context/auth'
import { Link } from '@/router'

export default function Profile() {
    const { user } = useAuth()

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Profile</h1>
            <div style={{ marginTop: '1rem' }}>
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
            </div>
            <div style={{ marginTop: '2rem' }}>
                <Link
                    to="/dashboard"
                    style={{
                        color: '#2563eb',
                        textDecoration: 'underline'
                    }}
                >
                    ← Back to Dashboard
                </Link>
            </div>
        </div>
    )
}