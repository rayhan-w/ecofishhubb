const newsItems = [
  {
    date: "May 22, 2025",
    title: "New publication on pesticide effects on zebrafish reproduction",
    excerpt: "Our latest study reveals significant impacts of organophosphate pesticides on zebrafish gonadal development.",
  },
  {
    date: "April 10, 2025",
    title: "Lab receives national research excellence award",
    excerpt: "Eco Fish Lab recognized for outstanding contributions to aquatic ecophysiology research in Bangladesh.",
  },
  {
    date: "March 5, 2025",
    title: "International collaboration with Kyushu University expanded",
    excerpt: "New joint research program on climate change impacts on freshwater fish species launched.",
  },
];

const NewsSection = () => (
  <section id="news" className="py-16 md:py-24 bg-background">
    <div className="container">
      <p className="text-muted-foreground text-sm uppercase tracking-widest mb-2">News</p>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-10">News</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {newsItems.map((item) => (
          <article
            key={item.title}
            className="group rounded-lg border border-border bg-card p-6 hover:shadow-md transition-shadow"
          >
            <span className="text-xs text-muted-foreground">{item.date}</span>
            <h3 className="text-lg font-display font-semibold text-card-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default NewsSection;
