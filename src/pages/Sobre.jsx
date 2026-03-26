export default function Sobre() {
    return (
      <section className="container">
        <h1>Sobre a Empresa</h1>
        
        <div className="sobre-content">
          <p>
            Nossa empresa nasceu com o objetivo de inovar no setor tecnológico, 
            trazendo soluções eficientes e sustentáveis para nossos clientes. 
            Com anos de experiência no mercado, buscamos sempre a excelência.
          </p>
        </div>
  
        <div className="mvv-container">
          <div className="mvv-card">
            <h3>Missão</h3>
            <p>Prover tecnologia de ponta com acessibilidade.</p>
          </div>
          
          <div className="mvv-card">
            <h3>Visão</h3>
            <p>Ser referência nacional em desenvolvimento web até 2030.</p>
          </div>
  
          <div className="mvv-card">
            <h3>Valores</h3>
            <p>Ética, Inovação, Respeito e Qualidade.</p>
          </div>
        </div>
      </section>
    );
  }