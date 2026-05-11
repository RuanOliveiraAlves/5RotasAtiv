function Perfil() {
    return (
        <section className="page">
            <div className="card">
                <h1>Perfil</h1>

                <p>
                    Desenvolvedor focado em aplicações web modernas.
                </p>

                <div className="info-grid">
                    <div className="info-box">
                        <h3>React</h3>
                        <p>Avançado</p>
                    </div>

                    <div className="info-box">
                        <h3>TypeScript</h3>
                        <p>Intermediário</p>
                    </div>

                    <div className="info-box">
                        <h3>Node.js</h3>
                        <p>Intermediário</p>
                    </div>

                    <div className="info-box">
                        <h3>Projetos</h3>
                        <p>20+ finalizados.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Perfil