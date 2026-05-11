function Home() {
    return (
        <section className="page">
            <div className="card">
                <h1>Home</h1>

                <p>
                    Plataforma moderna desenvolvida com React,
                    TypeScript e Vite.
                </p>

                <div className="info-grid">
                    <div className="info-box">
                        <h3>Projetos</h3>
                        <p>15 projetos criados.</p>
                    </div>

                    <div className="info-box">
                        <h3>Usuários</h3>
                        <p>1.240 usuários ativos.</p>
                    </div>

                    <div className="info-box">
                        <h3>Performance</h3>
                        <p>99% de estabilidade.</p>
                    </div>
                </div>

                <button className="btn">
                    Explorar Projeto
                </button>
            </div>
        </section>
    )
}

export default Home