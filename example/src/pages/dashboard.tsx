import { useAuth } from '@/context/auth'
import { useNavigate } from '@/router'

export default function Dashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.name}!</p>
            <div style={{ marginTop: '1rem' }}>
                <p><strong>Email:</strong> {user?.email}</p>
                <button
                    onClick={handleLogout}
                    style={{
                        marginTop: '1rem',
                        padding: '0.5rem 1rem',
                        backgroundColor: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    )
}