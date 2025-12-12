import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div>
            <header style={{
                backgroundColor: "#1e1e1e",
                padding: "15px 25px",
                display: "flex",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
            }}>
                <nav>
                    <ul style={{
                        display: "flex",
                        gap: "20px",
                        listStyle: "none",
                    }}>
                        <Link style={{ color: "#fff", textDecoration: "none", fontSize: "18px" }} to="/home">home</Link>
                        <Link style={{ color: "#fff", textDecoration: "none", fontSize: "18px" }} to="/acync">acync</Link>
                    </ul>
                </nav>
            </header>

            <main><Outlet /> </main>
            <footer></footer>
        </div>
    )
}

export default Layout