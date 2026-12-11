import { useState, useEffect } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('theme') === 'dark';
    });
    useEffect(() => {
        document.body.className = darkMode ? 'dark-mode' : '';

        localStorage.setItem(
            'theme',
            darkMode ? 'dark' : 'light'
        );
    }, [darkMode]);
    return (
        <div className="counter-card">

            <button
                className="theme-btn"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>

            <h1>Counter App</h1>

            <p className="subtitle">
                Track your numbers with ease.
            </p>

            <div className="counter-number">
                {count}
            </div>

            <div className="counter-buttons">
                <button className="minus-btn" onClick={() => setCount(count - 1)}>
                    −
                </button>

                <button className="plus-btn" onClick={() => setCount(count + 1)}>
                    +
                </button>
            </div>

            <button className="reset-btn" onClick={() => setCount(0)}>
                Reset Counter
            </button>

        </div>
    );
}

export default Counter;