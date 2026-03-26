import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-[70vh] flex items-center overflow-hidden">
    <img
      src={heroBg}
      alt="Underwater fish"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 hero-overlay" />

    <div className="relative container py-20 md:py-32">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 text-primary-foreground/70 text-sm tracking-widest uppercase mb-4">
          <span className="w-10 h-px bg-primary-foreground/40" />
          Science Beneath the Surface.
          <span className="w-10 h-px bg-primary-foreground/40" />
        </p>

        <div className="flex gap-3">
          <div className="accent-bar rounded-full hidden md:block" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight">
            Exploring Environmental Impacts on Fish Physiology
          </h1>
        </div>

        <p className="mt-6 text-primary-foreground/80 text-lg max-w-xl leading-relaxed">
          We investigate how environmental and human-induced factors shape fish physiology using
          advanced molecular techniques and biomarker analysis to drive sustainable aquatic research.
        </p>
      </div>
    </div>
  </section>
);

export default HeroSection;
