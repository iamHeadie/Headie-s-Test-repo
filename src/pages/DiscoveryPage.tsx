import { MapPin, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { collections } from "@/lib/data";
import CollectionRow from "@/components/CollectionRow";
import ShakeToDecide from "@/components/ShakeToDecide";

export default function DiscoveryPage() {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="px-4 pt-6 pb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">Hey bestie 👋</p>
          <h1 className="text-2xl font-serif font-bold text-foreground">What's your vibe today?</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-secondary rounded-full p-2.5 text-foreground">
            <MapPin size={18} />
          </button>
          <button className="relative bg-secondary rounded-full p-2.5 text-foreground">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 mb-5">
        <div className="bg-secondary rounded-2xl px-4 py-3 flex items-center gap-3">
          <span className="text-muted-foreground text-sm">🔍</span>
          <span className="text-muted-foreground text-sm">Search for something delicious...</span>
        </div>
      </div>

      {/* Quick tags */}
      <div className="flex gap-2 px-4 mb-6 overflow-x-auto scrollbar-hide">
        {["🔥 Trending", "🥗 Healthy", "🍕 Fast Food", "🍣 Asian", "🍰 Desserts"].map((tag) => (
          <motion.button
            key={tag}
            whileTap={{ scale: 0.95 }}
            className="bg-secondary text-foreground text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap"
          >
            {tag}
          </motion.button>
        ))}
      </div>

      {/* Shake to decide */}
      <div className="mb-6">
        <ShakeToDecide />
      </div>

      {/* Collections */}
      {collections.map((collection) => (
        <CollectionRow key={collection.id} collection={collection} />
      ))}
    </div>
  );
}
