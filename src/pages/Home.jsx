import Card from '../components/Card';

export default function Home() {
  const dadosCards = [
    { id: 1, titulo: "Inovação", descricao: "Soluções modernas para o mercado.", img: "https://www.novida.com.br/wp-content/uploads/2020/07/Inovacao-Aberta.jpg" },
    { id: 2, titulo: "Qualidade", descricao: "Excelência em cada detalhe.", img: "https://media.istockphoto.com/id/1457015402/photo/businessman-showing-digital-technology-check-icon-symbol-and-five-stars-best-quality.jpg?s=170667a&w=0&k=20&c=7JF7Xba-M1d_9tcIGysOrN1OzouyVmWxXhuhFLddCiY=" },
    { id: 3, titulo: "Suporte", descricao: "Atendimento 24h para você.", img: "https://www.findup.com.br/wp-content/uploads/2022/08/Prancheta-1-20-7.jpg" },
  ];

  return (
    <section className="container">
      <h1>Bem-vindo à nossa Empresa</h1>
      <div className="grid-cards">
        {dadosCards.map(item => (
          <Card key={item.id} titulo={item.titulo} descricao={item.descricao} imagem={item.img} />
        ))}
      </div>
    </section>
  );
}