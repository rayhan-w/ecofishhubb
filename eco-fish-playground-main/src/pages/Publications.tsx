import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fallbackStats = [
  { label: "Citation", value: "4,905" },
  { label: "h-index", value: "34" },
  { label: "i10-index", value: "84" },
  { label: "No of Publications", value: "141" },
];

const Publications = () => {
  const { data: stats = [] } = useQuery({
    queryKey: ["publication-stats"],
    queryFn: async () => {
      const { data, error } = await supabase.from("publication_stats").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const { data: pubs = [] } = useQuery({
    queryKey: ["publications"],
    queryFn: async () => {
      const { data, error } = await supabase.from("publications").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const displayStats = stats.length > 0 ? stats : fallbackStats;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Publications"
        subtitle="Honoring the scientists whose collaboration has enriched our research."
      />
      <section className="container py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {displayStats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl md:text-5xl font-display font-bold text-primary">{s.value}</p>
              <p className="text-muted-foreground text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      {pubs.length > 0 && (
        <section className="container pb-16">
          <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-6 border-b-2 border-secondary pb-2 inline-block">
            Publications in Journals having Impact Factor (IF)
          </h3>
          <ol className="space-y-4 text-sm text-foreground/90 leading-relaxed list-decimal list-inside">
            {pubs.map((pub) => (
              <li key={pub.id} className="pl-2" dangerouslySetInnerHTML={{ __html: pub.content }} />
            ))}
          </ol>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default Publications;
