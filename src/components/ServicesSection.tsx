import { Home, Building2, Palette, Ruler, TreeDeciduous, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Projetos Residenciais",
    description:
      "Criação de casas e apartamentos que refletem a personalidade e estilo de vida de cada cliente.",
  },
  {
    icon: Building2,
    title: "Projetos Comerciais",
    description:
      "Espaços corporativos funcionais e inspiradores que elevam a experiência de trabalho.",
  },
  {
    icon: Palette,
    title: "Design de Interiores",
    description:
      "Ambientes cuidadosamente planejados com móveis, cores e texturas harmoniosas.",
  },
  {
    icon: Ruler,
    title: "Reformas",
    description:
      "Transformação completa de espaços existentes com soluções criativas e eficientes.",
  },
  {
    icon: TreeDeciduous,
    title: "Paisagismo",
    description:
      "Integração perfeita entre arquitetura e natureza para ambientes mais acolhedores.",
  },
  {
    icon: Lightbulb,
    title: "Consultoria",
    description:
      "Orientação especializada para tornar seu projeto realidade com eficiência.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Serviços
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-tight">
            Como Posso <span className="text-gold">Ajudar</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Oferecemos uma gama completa de serviços para transformar suas
            ideias em projetos excepcionais.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-gold/30 hover:shadow-md transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-gold/10 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
