import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import { FlaskConical, CheckCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const ResearchProjects = () => {
  const { data: projects = [] } = useQuery({
    queryKey: ["research-projects"],
    queryFn: async () => {
      const { data, error } = await supabase.from("research_projects").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const ongoing = projects.filter(p => p.status === "ongoing");
  const completed = projects.filter(p => p.status === "completed");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero title="Projects" subtitle="Understanding Fish. Advancing Science." />
      <section className="container py-12 space-y-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <FlaskConical size={22} className="text-primary" />
            <h3 className="text-xl font-display font-bold text-foreground">
              Research Projects <span className="text-primary">(On going)</span>
            </h3>
          </div>
          {ongoing.length > 0 ? (
            <ol className="space-y-4 list-decimal list-inside text-sm text-foreground/90 leading-relaxed">
              {ongoing.map((p) => <li key={p.id} className="pl-2">{p.title}</li>)}
            </ol>
          ) : (
            <p className="text-muted-foreground text-sm">No ongoing projects listed yet.</p>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle size={22} className="text-secondary" />
            <h3 className="text-xl font-display font-bold text-foreground">
              Research Projects <span className="text-muted-foreground">(Completed)</span>
            </h3>
          </div>
          {completed.length > 0 ? (
            <ol className="space-y-4 list-decimal list-inside text-sm text-foreground/90 leading-relaxed">
              {completed.map((p) => <li key={p.id} className="pl-2">{p.title}</li>)}
            </ol>
          ) : (
            <p className="text-muted-foreground text-sm">No completed projects listed yet.</p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ResearchProjects;
