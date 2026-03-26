import { BookOpen, Users, FlaskConical, Award } from "lucide-react";

const stats = [
  { icon: BookOpen, label: "Publications", value: "200+" },
  { icon: Users, label: "Team Members", value: "25+" },
  { icon: FlaskConical, label: "Research Projects", value: "30+" },
  { icon: Award, label: "Awards", value: "15+" },
];

const StatsSection = () => (
  <section className="py-16 bg-primary">
    <div className="container grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <s.icon className="mx-auto mb-3 text-primary-foreground/80" size={32} />
          <p className="text-3xl font-display font-bold text-primary-foreground">{s.value}</p>
          <p className="text-primary-foreground/70 text-sm mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default StatsSection;
