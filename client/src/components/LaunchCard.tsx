import { type Launch } from "@shared/schema";
import { Github, Twitter, Globe, ArrowUpRight } from "lucide-react";

interface LaunchCardProps {
  launch: Launch;
}

export function LaunchCard({ launch }: LaunchCardProps) {
  return (
    <div className="group relative bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 hover:border-primary/50 transition-all duration-300 rounded-lg overflow-hidden">
      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="p-5 flex gap-4">
        {/* Image */}
        <div className="flex-shrink-0">
          <img 
            src={launch.imageUrl || "https://images.unsplash.com/photo-1614726365723-49cfae967a5b?w=150&h=150&fit=crop"} 
            alt={launch.name}
            className="w-16 h-16 rounded-md object-cover border border-white/10 group-hover:border-primary/50 transition-colors"
          />
        </div>

        {/* Content */}
        <div className="flex-grow min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-white font-display font-bold text-lg leading-none truncate group-hover:text-primary transition-colors">
                {launch.name}
              </h3>
              <span className="font-mono text-xs text-primary/80 mt-1 block">
                ${launch.ticker}
              </span>
            </div>
            <div className="flex gap-2">
              <a href={launch.website} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href={launch.github} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href={launch.twitter} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <p className="mt-2 text-sm text-zinc-400 line-clamp-2 font-light">
            {launch.description}
          </p>
        </div>
      </div>

      {/* Footer / Status */}
      <div className="px-5 py-3 bg-black/40 border-t border-white/5 flex justify-between items-center text-xs font-mono">
        <span className="text-zinc-500">
          {new Date(launch.createdAt || Date.now()).toLocaleDateString()}
        </span>
        <button className="flex items-center gap-1 text-primary hover:text-white transition-colors uppercase">
          View Chart <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
