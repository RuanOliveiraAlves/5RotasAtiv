import { Link } from "react-router-dom"

import UserRoutes from "./routes/userRoutes"

function App() {
    return (
        <>
            <header className="navbar">
                <div className="container nav-content">
                    <h1 className="logo">ViteProject</h1>

                    <nav className="links">
                        <Link to="/">Home</Link>

                        <Link to="/sobre">Sobre</Link>

                        <Link to="/contato">Contato</Link>

                        <Link to="/produtos">Produtos</Link>

                        <Link to="/perfil">Perfil</Link>
                    </nav>
                </div>
            </header>

            <UserRoutes />

            <footer className="footer">
                <p>Projeto moderno com React Router + Vite</p>
            </footer>
        </>
    )
}

export default App