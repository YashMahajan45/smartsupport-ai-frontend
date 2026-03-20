import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendMessage } from '../services/api';
import { useTheme } from '../context/ThemeContext';

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [sessionId] = useState(() =>
        'session_' + Date.now());
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();
    const username = localStorage.getItem('username');
    const { isDark, toggleTheme, colors } = useTheme();

    // Auto scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [messages]);

    // Welcome message
    useEffect(() => {
        setMessages([{
            role: 'ai',
            text: `Hello ${username}! 👋 I'm SmartSupport AI. How can I help you today?`
        }]);
    }, [username]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput('');

        // Add user message
        setMessages(prev => [...prev, {
            role: 'user',
            text: userMessage
        }]);

        setLoading(true);

        try {
            const response = await sendMessage({
                message: userMessage,
                sessionId: sessionId
            });

            // Add AI response
            setMessages(prev => [...prev, {
                role: 'ai',
                text: response.data.response
            }]);

        } catch (err) {
            setMessages(prev => [...prev, {
                role: 'ai',
                text: 'Sorry, something went wrong. Please try again!'
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh',
            background: colors.background,
            transition: 'all 0.3s ease'
        }}>

            {/* Header */}
            <div style={{
                background: colors.headerBg,
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}>
                {/* Left - Logo */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                }}>
                    <span style={{ fontSize: '32px' }}>🤖</span>
                    <div>
                        <div style={{
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '18px'
                        }}>
                            SmartSupport AI
                        </div>
                        <div style={{
                            color: '#90EE90',
                            fontSize: '12px'
                        }}>
                            ● Online
                        </div>
                    </div>
                </div>

                {/* Right - Controls */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                }}>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        style={{
                            background: 'rgba(255,255,255,0.2)',
                            border: '1px solid rgba(255,255,255,0.4)',
                            borderRadius: '20px',
                            padding: '6px 14px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            color: 'white',
                            transition: 'all 0.3s ease'
                        }}>
                        {isDark ? '☀️ Light' : '🌙 Dark'}
                    </button>

                    {/* Username */}
                    <span style={{
                        color: 'white',
                        fontSize: '14px'
                    }}>
                        👤 {username}
                    </span>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        style={{
                            background: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            border: '1px solid rgba(255,255,255,0.4)',
                            padding: '6px 16px',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            fontSize: '13px'
                        }}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Messages Container */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
            }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '8px',
                        justifyContent: msg.role === 'user' ?
                            'flex-end' : 'flex-start'
                    }}>

                        {/* AI Avatar */}
                        {msg.role === 'ai' && (
                            <div style={{ fontSize: '24px' }}>
                                🤖
                            </div>
                        )}

                        {/* Message Bubble */}
                        <div style={{
                            maxWidth: '65%',
                            padding: '12px 16px',
                            borderRadius: '18px',
                            fontSize: '15px',
                            lineHeight: '1.5',
                            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                            transition: 'all 0.3s ease',
                            ...(msg.role === 'user' ? {
                                background: colors.userBubble,
                                color: 'white',
                                borderBottomRightRadius: '4px'
                            } : {
                                background: colors.aiBubble,
                                color: colors.aiBubbleText,
                                borderBottomLeftRadius: '4px'
                            })
                        }}>
                            {msg.text}
                        </div>

                        {/* User Avatar */}
                        {msg.role === 'user' && (
                            <div style={{ fontSize: '24px' }}>
                                👤
                            </div>
                        )}
                    </div>
                ))}

                {/* Typing Indicator */}
                {loading && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '8px'
                    }}>
                        <div style={{ fontSize: '24px' }}>🤖</div>
                        <div style={{
                            background: colors.aiBubble,
                            color: colors.subText,
                            padding: '12px 16px',
                            borderRadius: '18px',
                            borderBottomLeftRadius: '4px',
                            fontStyle: 'italic',
                            fontSize: '15px',
                            boxShadow: '0 1px 4px rgba(0,0,0,0.1)'
                        }}>
                            AI is typing...
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{
                padding: '16px 24px',
                background: colors.inputBg,
                display: 'flex',
                gap: '12px',
                alignItems: 'center',
                boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease'
            }}>
                <textarea
                    style={{
                        flex: 1,
                        padding: '12px 16px',
                        border: `2px solid ${colors.inputBorder}`,
                        borderRadius: '24px',
                        fontSize: '15px',
                        outline: 'none',
                        resize: 'none',
                        fontFamily: 'inherit',
                        background: colors.background,
                        color: colors.inputText,
                        transition: 'all 0.3s ease'
                    }}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message... (Enter to send)"
                    rows={1}
                    disabled={loading}
                />

                {/* Send Button */}
                <button
                    onClick={handleSend}
                    disabled={loading}
                    style={{
                        width: '48px',
                        height: '48px',
                        background: colors.buttonBg,
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        fontSize: '20px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: loading ? 0.6 : 1,
                        transition: 'all 0.3s ease'
                    }}>
                    ➤
                </button>
            </div>
        </div>
    );
};

export default Chat;