import heroBg from "@/assets/hero-bg.jpg";

interface PageHeroProps {
  title: string;
  subtitle: string;
}

const PageHero = ({ title, subtitle }: PageHeroProps) => (
  <section className="relative h-56 md:h-64 flex items-center justify-center overflow-hidden">
    <img
      src={heroBg}
      alt=""
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 hero-overlay" />
    <div className="relative z-10 text-center px-4">
      <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-3 opacity-30 select-none absolute inset-0 flex items-center justify-center">
        {title}
      </h1>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground relative z-10">
        {title}
      </h2>
      <div className="flex items-center justify-center gap-3 mt-3">
        <span className="w-12 h-0.5 bg-secondary" />
        <p className="text-primary-foreground/80 text-sm md:text-base max-w-xl">
          {subtitle}
        </p>
        <span className="w-12 h-0.5 bg-secondary" />
      </div>
    </div>
  </section>
);

export default PageHero;
