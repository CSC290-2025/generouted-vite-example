import { Navigate, useLocation } from 'react-router'

import { useAuth } from '@/context/auth'
import type { Path } from '@/router'

const PRIVATE: Path[] = ['/dashboard', '/profile']
const PUBLIC: Path[] = ['/login', '/register']

export const Redirects = ({ children }: { children: React.ReactNode }) => {
    const auth = useAuth()
    const location = useLocation()

    const authenticatedOnPublicPath = auth.active && PUBLIC.includes(location.pathname as Path)
    const unAuthenticatedOnPrivatePath = !auth.active && PRIVATE.includes(location.pathname as Path)

    if (authenticatedOnPublicPath) return <Navigate to="/dashboard" replace />
    if (unAuthenticatedOnPrivatePath) return <Navigate to="/login" replace />

    return <>{children}</>
}