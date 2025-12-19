import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";

const projects = [
  {
    id: 1,
    image: project1,
    title: "Residência Moderna",
    category: "Residencial",
  },
  {
    id: 2,
    image: project2,
    title: "Edifício Corporativo",
    category: "Comercial",
  },
  {
    id: 3,
    image: project3,
    title: "Suíte Master",
    category: "Interiores",
  },
  {
    id: 4,
    image: project4,
    title: "Restaurante Gourmet",
    category: "Comercial",
  },
  {
    id: 5,
    image: project5,
    title: "Villa Mediterrânea",
    category: "Residencial",
  },
  {
    id: 6,
    image: project6,
    title: "Penthouse Luxo",
    category: "Interiores",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Portfólio
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 leading-tight">
            Projetos em <span className="text-gold">Destaque</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Uma seleção dos nossos trabalhos mais recentes que refletem nossa
            paixão pela arquitetura e design.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-sm hover:shadow-lg transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block text-gold text-xs font-medium tracking-wider uppercase mb-2">
                  {project.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-primary-foreground">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contato"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-all duration-300 hover:scale-105"
          >
            Ver Todos os Projetos
          </a>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
