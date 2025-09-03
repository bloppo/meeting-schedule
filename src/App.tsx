import './index.css';
import { Link, Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';

const App = () => {
    // State for current date and time (e.g., Sep 2, 2025 9:05 AM)
    const [currentTime, setCurrentTime] = useState(() => {
        const d = new Date();
        const dateStr = d.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
        let hour = d.getHours()
        const minute = d.getMinutes();
        const ampm = hour >= 12 ? 'PM' : 'AM';
        hour = hour % 12;
        if (hour === 0) hour = 12;
        const timeStr = `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
        return `${dateStr} ${timeStr}`;
    });

    useEffect(() => {
        // Update date and time every 10 seconds
        const intervalTime = setInterval(() => {
            const d = new Date();
            const dateStr = d.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
            let hour = d.getHours();
            const minute = d.getMinutes();
            const ampm = hour >= 12 ? 'PM' : 'AM';
            hour = hour % 12;
            if (hour === 0) hour = 12;
            const timeStr = `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
            setCurrentTime(`${dateStr} ${timeStr}`);
        }, 10000);
        // Set immediately in case the minute just changed
        const timeoutTime = setTimeout(() => {
            const d = new Date();
            const dateStr = d.toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' });
            let hour = d.getHours();
            const minute = d.getMinutes();
            const ampm = hour >= 12 ? 'PM' : 'AM';
            hour = hour % 12;
            if (hour === 0) hour = 12;
            const timeStr = `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
            setCurrentTime(`${dateStr} ${timeStr}`);
        }, (10 - new Date().getSeconds() % 10) * 1000);
        return () => {
            clearInterval(intervalTime);
            clearTimeout(timeoutTime);
        };
    }, []);

    return (
        <div className="layout-container">
            <header className="layout-header">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: '100%', textAlign: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                        Meeting Schedule
                    </div>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', fontSize: '1rem' }}>
                        <a href="#" style={{ textDecoration: 'underline', color: '#fff', fontWeight: 'bold' }}>Mikes Bar</a>
                        <span style={{ fontWeight: 'bold' }}>{currentTime}</span>
                    </div>
                </div>
            </header>
            <div className="layout-body">
                <aside className="layout-sidebar">
                    <nav>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>
                                <Link to="/login" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Login</Link>
                            </li>
                        </ul>
                    </nav>
                </aside>
                <main className="layout-main">
                    Main Content
                    <Outlet />
                </main>
            </div>
            <footer className="layout-footer">
                Footer
                <span style={{ float: 'left' }}>
                    <a href="/terms" style={{ color: '#fff', textDecoration: 'underline', marginLeft: '1rem' }}>Terms Of Service</a>
                </span>
            </footer>
        </div>
    );
}

export default App;
