import architectPortrait from "@/assets/architect-portrait.jpg";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
              <img
                src={architectPortrait}
                alt="Arquiteto"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-gold rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4">
              Sobre Mim
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
              Criando Espaços que
              <span className="text-gold"> Inspiram</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mb-6 leading-relaxed">
              Com mais de 15 anos de experiência em arquitetura e design de
              interiores, minha missão é transformar sonhos em realidade
              através de projetos que combinam inovação, funcionalidade e
              beleza atemporal.
            </p>
            <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed">
              Cada projeto é único e desenvolvido com atenção meticulosa aos
              detalhes, sempre respeitando a identidade e as necessidades de
              cada cliente.
            </p>
            <div className="flex flex-wrap gap-8">
              <div>
                <span className="font-serif text-4xl font-semibold text-gold">15+</span>
                <p className="text-sm text-muted-foreground mt-1">Anos de Experiência</p>
              </div>
              <div>
                <span className="font-serif text-4xl font-semibold text-gold">200+</span>
                <p className="text-sm text-muted-foreground mt-1">Projetos Realizados</p>
              </div>
              <div>
                <span className="font-serif text-4xl font-semibold text-gold">50+</span>
                <p className="text-sm text-muted-foreground mt-1">Prêmios</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
