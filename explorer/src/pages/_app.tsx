import { Outlet } from 'react-router'

import { Routes, Container } from '@/components'
import { AuthProvider, useAuth } from '@/context/auth'
import { Redirects } from '@/config/redirects'

const source = import.meta.url

function AppContent() {
    const { active, user } = useAuth()

    return (
        <section className="flex min-h-screen bg-slate-50 text-slate-700">
            <main className="container mx-auto flex min-h-full flex-1 space-x-10 p-8">
                <Routes />
                <div className="flex flex-col h-full flex-1 rounded-sm">
                    <div className="flex justify-between items-center mb-8 p-4 bg-white rounded-lg border border-dashed border-slate-500">
                        <div className="text-lg font-semibold text-primary">
                            Generouted Authentication Explorer
                        </div>

                        <div className="flex items-center space-x-4">
                            {active ? (
                                <span className="text-sm text-gray-600">
                                    Logged in as {user?.name}
                                </span>
                            ) : (
                                <span className="text-sm text-gray-600">
                                    Not logged in
                                </span>
                            )}
                        </div>
                    </div>

                    <Container source={source}>
                        <Redirects>
                            <Outlet/>
                        </Redirects>
                    </Container>
                </div>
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