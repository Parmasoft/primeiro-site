import ServiceItem from "./ServiceItem";

function Services() {
  const servicos = [
    "Criação de sites",
    "Aprendizado em React",
    "Estruturação de projetos",
    "Evolução passo a passo"
  ];

  return (
    <section id="servicos">
      <header>
        <h2>Serviços</h2>
      </header>

      <div>
        <ul>
          {servicos.map((item, index) => (
            <ServiceItem key={index} texto={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
