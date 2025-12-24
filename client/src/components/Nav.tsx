import { Terminal, Wallet, FileText, List, Shield } from "lucide-react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface NavProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onScrollTo: (id: string) => void;
}

interface PhantomProvider {
  isPhantom?: boolean;
  connect: () => Promise<{ publicKey: { toString: () => string } }>;
  disconnect: () => Promise<void>;
}

export function Nav({ currentView, onNavigate, onScrollTo }: NavProps) {
  const { toast } = useToast();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleWalletConnect = async () => {
    setIsConnecting(true);
    try {
      const provider = (window as any).phantom?.solana as PhantomProvider;
      
      if (!provider || !provider.isPhantom) {
        toast({
          title: "Phantom Wallet Not Found",
          description: "Please install Phantom Wallet extension",
          variant: "destructive",
        });
        window.open('https://phantom.app/', '_blank');
        setIsConnecting(false);
        return;
      }

      const response = await provider.connect();
      const walletAddress = response.publicKey.toString();
      
      toast({
        title: "Wallet Connected",
        description: `Connected: ${walletAddress.slice(0, 4)}...${walletAddress.slice(-4)}`,
        variant: "default",
        className: "bg-black border-primary text-primary font-mono",
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Failed to connect wallet",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-white/5 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => onNavigate('landing')}
        >
          <div className="w-10 h-10 bg-primary/10 border border-primary text-primary rounded-md flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all duration-300">
            <Terminal className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-white group-hover:text-primary transition-colors">
            GitPad<span className="animate-pulse">_</span>
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 text-sm font-mono text-primary/70">
          <button 
            onClick={() => onScrollTo('criteria')} 
            className="hover:text-primary transition-colors flex items-center gap-2"
          >
            <Shield className="w-3 h-3" />
            [ Criteria ]
          </button>
          <button 
            onClick={() => onScrollTo('docs')} 
            className="hover:text-primary transition-colors flex items-center gap-2"
          >
            <FileText className="w-3 h-3" />
            [ Docs ]
          </button>
          <button 
            onClick={() => onNavigate('trenches')} 
            className={cn(
              "hover:text-primary transition-colors flex items-center gap-2",
              currentView === 'trenches' && "text-primary font-bold"
            )}
          >
            <List className="w-3 h-3" />
            [ Trenches ]
          </button>
        </div>

        {/* Wallet Button */}
        <button 
          onClick={handleWalletConnect}
          disabled={isConnecting}
          className="group relative px-6 py-2.5 bg-zinc-900 border border-zinc-700 text-white font-mono text-xs font-bold uppercase tracking-wider overflow-hidden rounded-sm hover:border-primary hover:text-primary transition-all duration-300 neon-box hover:shadow-[0_0_20px_rgba(0,255,148,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Wallet className="w-4 h-4" />
            {isConnecting ? "Connecting..." : "Connect Wallet"}
          </span>
          <div className="absolute inset-0 bg-primary/10 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
        </button>
      </div>
    </nav>
  );
}
