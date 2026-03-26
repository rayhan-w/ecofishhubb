import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const items = [
  "Prof. Dr. Md. Shahjahan has been elected as BAS Fellow",
  "New research on microplastic impacts published in Aquatic Toxicology",
];

const TrendingBar = () => {
  const [idx, setIdx] = useState(0);

  return (
    <div className="bg-background border-b border-border">
      <div className="container flex items-center gap-3 py-2">
        <span className="trending-badge shrink-0">Trending</span>
        <p className="text-sm text-foreground truncate flex-1">{items[idx]}</p>
        <div className="flex gap-1 shrink-0">
          <button onClick={() => setIdx((idx - 1 + items.length) % items.length)} className="text-muted-foreground hover:text-foreground">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => setIdx((idx + 1) % items.length)} className="text-muted-foreground hover:text-foreground">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrendingBar;
