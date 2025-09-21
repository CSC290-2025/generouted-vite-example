import { Outlet } from 'react-router'

import { Link, useModals, useNavigate, useParams } from '@/router'
import { AuthProvider, useAuth } from '@/context/auth'
import { Redirects } from '@/config/redirects'

export const Catch = () => {
    return <div>Something went wrong... Caught at _app error boundary</div>
}

export const Pending = () => <div>Loading from _app...</div>

function AppContent() {
    const navigate = useNavigate()
    const modals = useModals()
    const { id, pid } = useParams('/posts/:id/:pid?')
    const { active, user, logout } = useAuth()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <section style={{ margin: 24 }}>
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
                padding: '1rem',
                backgroundColor: '#f9fafb',
                borderRadius: '8px'
            }}>
                <div style={{ display: 'flex', gap: 24 }}>
                    <Link to="/">Home</Link>
                    <Link to={{ pathname: '/about' }}>About</Link>
                    <Link to="/posts">Posts</Link>
                    <Link to="/posts/:id/:pid?" params={{ id: '1', pid: '2' }}>
                        Posts by id/pid
                    </Link>
                    <Link to="/posts/:id" params={{ id: 'id' }}>
                        Posts by id
                    </Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/gallery/:id" params={{ id: '1' }}>
                        Open a route modal at gallery
                    </Link>
                </div>

                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    {active ? (
                        <>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/profile">Profile</Link>
                            <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                Welcome, {user?.name}!
                            </span>
                            <button
                                onClick={handleLogout}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: '#dc2626',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer'
                                }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    )}
                </div>
            </header>

            <div style={{ display: 'flex', gap: 16, marginBottom: '1rem' }}>
                <button onClick={() => modals.open('/modal')}>Global modal at current route</button>
                <button onClick={() => modals.open('/modal', { at: '/about' })}>Global modal at /about</button>
            </div>

            <main>
                <Redirects>
                    <Outlet />
                </Redirects>
            </main>
        </section>
    )
}

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    )
}