import { User } from "lucide-react";

interface PersonCardProps {
  name: string;
  role: string;
  description?: string;
  imageUrl?: string;
}

const PersonCard = ({ name, role, description, imageUrl }: PersonCardProps) => (
  <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
    <div className="aspect-square bg-muted overflow-hidden">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <User size={64} className="text-muted-foreground/40" />
        </div>
      )}
    </div>
    <div className="p-4">
      <h3 className="font-display font-bold text-foreground text-lg leading-tight">
        {name}
      </h3>
      <p className="text-sm text-primary font-medium mt-1">{role}</p>
      {description && (
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-3">
          {description}
        </p>
      )}
    </div>
  </div>
);

export default PersonCard;
