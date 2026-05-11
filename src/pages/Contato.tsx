function Contato() {
    return (
        <section className="page">
            <div className="card">
                <h1>Contato</h1>

                <div className="info-grid">
                    <div className="info-box">
                        <h3>Email</h3>
                        <p>contato@viteproject.com</p>
                    </div>

                    <div className="info-box">
                        <h3>Telefone</h3>
                        <p>(24) 99999-9999</p>
                    </div>

                    <div className="info-box">
                        <h3>Localização</h3>
                        <p>Brasil</p>
                    </div>
                </div>

                <button className="btn">
                    Entrar em Contato
                </button>
            </div>
        </section>
    )
}

export default Contato