import { createContext, useContext, useState, ReactNode } from 'react'

interface AuthContextType {
    active: boolean
    user: { name: string; email: string } | null
    login: (email: string, password: string) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [active, setActive] = useState(false)
    const [user, setUser] = useState<{ name: string; email: string } | null>(null)

    const login = async (email: string, password: string): Promise<void> => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        if (email === 'demo@example.com' && password === 'password') {
            setActive(true)
            setUser({ name: 'Demo User', email })
        } else {
            throw new Error('Invalid credentials')
        }
    }

    const logout = () => {
        setActive(false)
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ active, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}