import heroImage from "@/assets/hero-architecture.jpg";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Arquitetura moderna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-gold text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6 animate-fade-up opacity-0 animation-delay-100" style={{ animationFillMode: 'forwards' }}>
            Arquitetura & Design
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-primary-foreground leading-tight mb-6 animate-fade-up opacity-0 animation-delay-200" style={{ animationFillMode: 'forwards' }}>
            Transformando
            <br />
            <span className="text-gold">Espaços</span> em Arte
          </h1>
          <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl mx-auto mb-8 animate-fade-up opacity-0 animation-delay-300" style={{ animationFillMode: 'forwards' }}>
            Criamos projetos arquitetônicos que unem funcionalidade e estética,
            transformando cada espaço em uma experiência única.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0 animation-delay-400" style={{ animationFillMode: 'forwards' }}>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gold text-accent-foreground font-medium text-sm hover:bg-gold-dark transition-all duration-300 hover:scale-105 shadow-gold"
            >
              Ver Projetos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-primary-foreground/30 text-primary-foreground font-medium text-sm hover:bg-primary-foreground/10 transition-all duration-300"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
