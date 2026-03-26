import professorImg from "@/assets/professor.jpg";

const ProfessorSection = () => (
  <section className="py-16 md:py-24 bg-background">
    <div className="container grid md:grid-cols-2 gap-12 items-center">
      <div>
        <p className="flex items-center gap-3 text-muted-foreground text-sm mb-2">
          <span className="w-8 h-px bg-border" />
          Pioneering research in fish Ecophysiology since 2017.
        </p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          Prof. Dr. Md Shahjahan
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          Department of Fisheries Management, Bangladesh Agricultural University (BAU),
          Mymensingh-2202, Bangladesh
        </p>
        <p className="text-foreground/80 leading-relaxed text-sm">
          <strong>Prof. Dr. Md. Shahjahan</strong> earned BSc Fisheries (Hons.) and MS in
          Fisheries Management degree from Bangladesh Agricultural University (BAU) with{" "}
          <strong>First class First</strong> position. He obtained <strong>PhD degree</strong>{" "}
          under Monbukagakusho scholarship from <strong>Kyushu University, Japan</strong> in the
          field of reproductive molecular neuroendocrinology in 2010. Professor Shahjahan
          completed his <strong>postdoctoral</strong> research in{" "}
          <strong>Niigata University</strong> funded by the JSPS of Japanese government. He
          completed another <strong>post-doctoral</strong> study at the{" "}
          <strong>Monash University</strong> with an award by the Australian government.
        </p>
        <div className="flex gap-4 mt-6">
          <a href="#" className="px-5 py-2 rounded bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            Scopus
          </a>
          <a href="#" className="px-5 py-2 rounded bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
            Google Scholar
          </a>
        </div>
      </div>
      <div className="flex justify-center">
        <img
          src={professorImg}
          alt="Prof. Dr. Md Shahjahan"
          className="w-full max-w-sm rounded-lg shadow-lg object-cover"
        />
      </div>
    </div>
  </section>
);

export default ProfessorSection;
