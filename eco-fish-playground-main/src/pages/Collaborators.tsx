import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import { Mail, Phone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const Collaborators = () => {
  const { data: collaborators = [] } = useQuery({
    queryKey: ["collaborators"],
    queryFn: async () => {
      const { data, error } = await supabase.from("collaborators").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="Scientific Collaborators"
        subtitle="Honoring the scientists whose collaboration has enriched our research."
      />
      <section className="container py-12">
        {collaborators.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collaborators.map((c) => (
              <div key={c.id} className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow text-center">
                {c.image_url && (
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-display font-bold text-foreground text-lg">{c.name}</h3>
                  {c.affiliation && <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{c.affiliation}</p>}
                  <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                    {c.phone && (
                      <p className="flex items-center justify-center gap-1.5">
                        <Phone size={12} className="text-primary" />
                        <a href={`tel:${c.phone}`} className="hover:text-primary transition-colors">{c.phone}</a>
                      </p>
                    )}
                    {c.email && (
                      <p className="flex items-center justify-center gap-1.5">
                        <Mail size={12} className="text-primary" />
                        <a href={`mailto:${c.email}`} className="hover:text-primary transition-colors">{c.email}</a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center">No collaborators listed yet. Add them from the admin panel.</p>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Collaborators;
