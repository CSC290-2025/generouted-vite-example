import { useState } from 'react'
import { Link } from '@/router'
import { Container } from '@/components'

const source = import.meta.url

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [errors, setErrors] = useState<string[]>([])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const newErrors: string[] = []

        if (!formData.name) newErrors.push('Name is required')
        if (!formData.email) newErrors.push('Email is required')
        if (!formData.password) newErrors.push('Password is required')
        if (formData.password !== formData.confirmPassword) {
            newErrors.push('Passwords do not match')
        }

        setErrors(newErrors)

        if (newErrors.length === 0) {
            alert('Registration would happen here! For demo, please use the login page.')
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <Container source={source}>
            <div className="p-6 space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 bg-blue-50 p-4 rounded-sm">
                    <p className="text-sm text-blue-700">
                        <h2 className="text-lg font-semibold text-blue-800">Public Route</h2>
                        Same pattern as <code>/login</code> - this is a public route that redirects authenticated users away.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-sm border">
                    <h1 className="text-2xl font-bold mb-6">Register</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-hidden focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        {errors.length > 0 && (
                            <div className="text-red-600 text-sm">
                                {errors.map((error, index) => (
                                    <div key={index}>• {error}</div>
                                ))}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md"
                        >
                            Register
                        </button>
                    </form>

                    <p className="mt-4 text-center text-sm">
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="text-blue-600 hover:underline"
                        >
                            Login
                        </Link>
                    </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-sm border text-sm">
                    <h3 className="font-semibold mb-2">Route Pattern:</h3>
                    <ul className="space-y-1 text-gray-700">
                        <li>• File: <code>src/pages/register.tsx</code></li>
                        <li>• Route: <code>/register</code></li>
                        <li>• Behavior: Same as <code>/login</code> - public route with redirect</li>
                        <li>• For demo purposes, use login page to test authentication</li>
                    </ul>
                </div>
            </div>
        </Container>
    )
}