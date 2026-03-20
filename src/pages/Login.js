import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        email: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { isDark, toggleTheme, colors } = useTheme();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let response;
            if (isLogin) {
                response = await loginUser({
                    username: formData.username,
                    password: formData.password
                });
            } else {
                response = await registerUser(formData);
            }

            localStorage.setItem('token',
                response.data.token);
            localStorage.setItem('username',
                response.data.username);
            navigate('/chat');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Something went wrong!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isDark ?
                '#1a1a2e' :
                'linear-gradient(135deg, #667eea, #764ba2)',
            transition: 'all 0.3s ease'
        }}>
            <div style={{
                background: colors.cardBg,
                borderRadius: '16px',
                padding: '40px',
                width: '100%',
                maxWidth: '400px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
            }}>

                {/* Theme Toggle */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginBottom: '10px'
                }}>
                    <button
                        onClick={toggleTheme}
                        style={{
                            background: colors.toggleBg,
                            border: `1px solid ${colors.toggleBorder}`,
                            borderRadius: '20px',
                            padding: '6px 14px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            color: colors.text,
                            transition: 'all 0.3s ease'
                        }}>
                        {isDark ? '☀️ Light' : '🌙 Dark'}
                    </button>
                </div>

                {/* Logo */}
                <div style={{
                    fontSize: '28px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    marginBottom: '10px',
                    color: '#667eea'
                }}>
                    🤖 SmartSupport AI
                </div>

                {/* Title */}
                <h2 style={{
                    textAlign: 'center',
                    marginBottom: '24px',
                    color: colors.text,
                    fontSize: '20px',
                    transition: 'all 0.3s ease'
                }}>
                    {isLogin ? 'Welcome Back!' : 'Create Account'}
                </h2>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <input
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            marginBottom: '16px',
                            border: `2px solid ${colors.inputBorder}`,
                            borderRadius: '8px',
                            fontSize: '15px',
                            outline: 'none',
                            boxSizing: 'border-box',
                            background: colors.inputBg,
                            color: colors.inputText,
                            transition: 'all 0.3s ease'
                        }}
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    {!isLogin && (
                        <input
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                marginBottom: '16px',
                                border: `2px solid ${colors.inputBorder}`,
                                borderRadius: '8px',
                                fontSize: '15px',
                                outline: 'none',
                                boxSizing: 'border-box',
                                background: colors.inputBg,
                                color: colors.inputText,
                                transition: 'all 0.3s ease'
                            }}
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    )}

                    <input
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            marginBottom: '16px',
                            border: `2px solid ${colors.inputBorder}`,
                            borderRadius: '8px',
                            fontSize: '15px',
                            outline: 'none',
                            boxSizing: 'border-box',
                            background: colors.inputBg,
                            color: colors.inputText,
                            transition: 'all 0.3s ease'
                        }}
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    {error && (
                        <p style={{
                            color: '#e74c3c',
                            fontSize: '14px',
                            marginBottom: '12px',
                            textAlign: 'center'
                        }}>{error}</p>
                    )}

                    <button
                        style={{
                            width: '100%',
                            padding: '13px',
                            background: colors.buttonBg,
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginTop: '4px',
                            transition: 'all 0.3s ease'
                        }}
                        type="submit"
                        disabled={loading}>
                        {loading ? 'Please wait...' :
                            isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    marginTop: '20px',
                    color: colors.subText,
                    fontSize: '14px'
                }}>
                    {isLogin ?
                        "Don't have an account? " :
                        "Already have an account? "}
                    <span
                        style={{
                            color: '#667eea',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}
                        onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Register' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;