const AboutSection = () => (
  <section id="about" className="py-16 md:py-24 section-alt">
    <div className="container max-w-4xl text-center">
      <p className="text-muted-foreground text-sm uppercase tracking-widest mb-2">About Us</p>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">About Us</h2>
      <p className="text-primary font-medium mb-8">Understanding Fish. Advancing Science.</p>

      <div className="text-left space-y-4 text-foreground/80 leading-relaxed text-sm">
        <p>
          The Laboratory of Fish Ecophysiology was established in 2017 by Prof. Dr. Md Shahjahan.
          The primary focus of the lab is to analyze the impacts of environmental factors (such as
          temperature, light, and salinity) and anthropogenic factors (such as pesticides, heavy
          metals, and microplastics) on fish physiology, particularly in relation to growth and
          reproduction.
        </p>
        <p>
          Physiological parameters of blood are used as biomarkers, alongside molecular techniques
          like real-time PCR. The lab is equipped with several experimental ponds and a wet
          laboratory, where fish are reared and treated in various sizes of aquaria and cemented
          tanks.
        </p>
        <p>
          Model experimental species include zebrafish (<em>Danio rerio</em>), Nile tilapia (
          <em>Oreochromis niloticus</em>), Indian major carp rohu (<em>Labeo rohita</em>), striped
          catfish (<em>Pangasianodon hypophthalmus</em>), and common carp (
          <em>Cyprinus carpio</em>).
        </p>
      </div>
    </div>
  </section>
);

export default AboutSection;
