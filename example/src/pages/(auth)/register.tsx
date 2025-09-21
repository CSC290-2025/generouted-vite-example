import { useState } from 'react'
import { Link } from '@/router'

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
        <div style={{
            maxWidth: '400px',
            margin: '2rem auto',
            padding: '2rem',
            border: '1px solid #e5e7eb',
            borderRadius: '8px'
        }}>
            <h1 style={{ marginBottom: '1.5rem' }}>Register</h1>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px'
                        }}
                    />
                </div>

                {errors.length > 0 && (
                    <div style={{
                        color: '#dc2626',
                        fontSize: '0.875rem',
                        marginBottom: '1rem'
                    }}>
                        {errors.map((error, index) => (
                            <div key={index}>• {error}</div>
                        ))}
                    </div>
                )}

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: '#059669',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Register
                </button>
            </form>

            <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
                Already have an account?{' '}
                <Link
                    to="/login"
                    style={{ color: '#2563eb', textDecoration: 'underline' }}
                >
                    Login
                </Link>
            </p>
        </div>
    )
}