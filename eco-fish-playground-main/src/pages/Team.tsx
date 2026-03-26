import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import PersonCard from "@/components/PersonCard";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const fallbackMembers = [
  { name: "Wahidul Abrar", role: "PhD Student", description: "Research Title: Exploring the Potential of Asian Seabass (Lates calcarifer) in Freshwater Aquaculture", imageUrl: "https://ecofishlab.com/wp-content/uploads/2025/05/265517792_1786688141524187_7674889699835547238_n-e1747111109851.jpeg" },
  { name: "Md. Sarower-E-Mahfuj", role: "PhD Student", description: "Research Title: Study of the protective effects of probiotics and spirulina on climate-induced sufferings in the rohu Labeo rohita", imageUrl: "https://ecofishlab.com/wp-content/uploads/2025/05/Uppsala-picture_1-e1747111243741.jpeg" },
];

const Team = () => {
  const { data: members = [] } = useQuery({
    queryKey: ["team-members"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  const displayMembers = members.length > 0
    ? members.map(m => ({ name: m.name, role: m.role, description: m.description ?? undefined, imageUrl: m.image_url ?? undefined }))
    : fallbackMembers;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        title="People Powering Our Mission"
        subtitle="A dedicated group of researchers driving innovation in fish ecophysiology."
      />
      <section className="container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayMembers.map((member, i) => (
            <PersonCard key={i} {...member} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Team;
