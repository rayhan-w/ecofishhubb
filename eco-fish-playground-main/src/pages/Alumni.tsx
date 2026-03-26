import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import PersonCard from "@/components/PersonCard";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Alumni = () => {
  const { data: alumni = [] } = useQuery({
    queryKey: ["alumni"],
    queryFn: async () => {
      const { data, error } = await supabase.from("alumni").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const phdAlumni = alumni.filter(a => a.category === "phd");
  const msAlumni = alumni.filter(a => a.category === "ms");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Honoring Our Alumni"
        subtitle="Proud of the researchers who began their journey with us and now shape aquatic science globally."
      />
      <section className="container py-12">
        <h3 className="text-xl font-display font-bold text-foreground mb-6 border-b-2 border-secondary pb-2 inline-block">
          PhD Alumni
        </h3>
        {phdAlumni.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {phdAlumni.map((a) => (
              <PersonCard key={a.id} name={a.name} role={a.role} description={a.description ?? undefined} imageUrl={a.image_url ?? undefined} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">No PhD alumni listed yet. Add them from the admin panel.</p>
        )}
      </section>
      <section className="container pb-16">
        <h3 className="text-xl font-display font-bold text-foreground mb-6 border-b-2 border-secondary pb-2 inline-block">
          MS Alumni (Selected)
        </h3>
        {msAlumni.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {msAlumni.map((a) => (
              <PersonCard key={a.id} name={a.name} role={a.role} description={a.description ?? undefined} imageUrl={a.image_url ?? undefined} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">No MS alumni listed yet. Add them from the admin panel.</p>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Alumni;
