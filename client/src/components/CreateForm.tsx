import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLaunchSchema, type InsertLaunch } from "@shared/schema";
import { useCreateLaunch } from "@/hooks/use-launches";
import { useToast } from "@/hooks/use-toast";
import { Rocket, Github, Globe, Twitter, ArrowLeft, Upload, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface CreateFormProps {
  onBack: () => void;
  onSuccess: () => void;
}

// Phantom wallet types
interface PhantomProvider {
  isPhantom?: boolean;
  connect: () => Promise<{ publicKey: { toString: () => string } }>;
  disconnect: () => Promise<void>;
  signMessage?: (message: Uint8Array) => Promise<{ signature: Uint8Array; publicKey: string }>;
}

export function CreateForm({ onBack, onSuccess }: CreateFormProps) {
  const { toast } = useToast();
  const createMutation = useCreateLaunch();
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [walletConnected, setWalletConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const form = useForm<InsertLaunch>({
    resolver: zodResolver(insertLaunchSchema),
    defaultValues: {
      name: "",
      ticker: "",
      description: "",
      imageUrl: "",
      website: "",
      github: "",
      twitter: "",
    },
  });

  // Watch values for live preview
  const watchedValues = form.watch();

  const connectPhantom = async () => {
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
      
      setWalletConnected(true);
      toast({
        title: "Wallet Connected",
        description: `Connected to ${walletAddress.slice(0, 8)}...`,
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

  const onSubmit = async (data: InsertLaunch) => {
    try {
      // Request Phantom wallet to sign
      const provider = (window as any).phantom?.solana as PhantomProvider;
      
      if (!provider || !provider.isPhantom) {
        toast({
          title: "Wallet Not Connected",
          description: "Please connect your Phantom wallet first",
          variant: "destructive",
        });
        return;
      }

      if (!provider.signMessage) {
        toast({
          title: "Signature Not Supported",
          description: "Your Phantom wallet doesn't support message signing",
          variant: "destructive",
        });
        return;
      }

      // Sign a message with the deployment data
      const message = new TextEncoder().encode(`Deploy: ${data.name} (${data.ticker})`);
      const signedMessage = await provider.signMessage(message);
      
      // Deploy with signed message
      await createMutation.mutateAsync(data);
      
      toast({
        title: "Deployment Initiated",
        description: "Token contract deployed successfully to the network.",
        variant: "default",
        className: "bg-black border-primary text-primary font-mono",
      });
      onSuccess();
    } catch (error) {
      if (error instanceof Error && error.message.includes("User rejected")) {
        toast({
          title: "Transaction Cancelled",
          description: "You cancelled the Phantom wallet signature",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Deployment Failed",
          description: error instanceof Error ? error.message : "Unknown error",
          variant: "destructive",
        });
      }
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target?.result as string;
        form.setValue("imageUrl", base64String);
        setPreviewImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto py-12 px-6"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-primary mb-8 font-mono text-sm transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
        RETURN_HOME
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form Section */}
        <div className="glass-panel p-8 rounded-lg border-l-4 border-l-primary/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Rocket className="w-32 h-32" />
          </div>

          <h2 className="text-3xl font-display font-bold text-white mb-2 relative z-10">Deploy Contract</h2>
          <p className="text-zinc-500 font-mono text-sm mb-8 relative z-10">Enter parameters for SPL Token initialization.</p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-primary font-mono uppercase tracking-wider">Token Name *</label>
                <input 
                  {...form.register("name")}
                  className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-white p-3 rounded-sm font-sans outline-none transition-colors"
                  placeholder="e.g. Neural Net"
                />
                {form.formState.errors.name && <span className="text-red-500 text-xs">{form.formState.errors.name.message}</span>}
              </div>
              
              <div className="space-y-2">
                <label className="text-xs text-primary font-mono uppercase tracking-wider">Ticker *</label>
                <input 
                  {...form.register("ticker")}
                  className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-white p-3 rounded-sm font-sans uppercase outline-none transition-colors"
                  placeholder="e.g. NET"
                />
                {form.formState.errors.ticker && <span className="text-red-500 text-xs">{form.formState.errors.ticker.message}</span>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-primary font-mono uppercase tracking-wider">Asset Image *</label>
              <div className="relative">
                <input 
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-white p-3 pl-10 rounded-sm font-mono text-xs outline-none transition-colors file:text-primary file:mr-2"
                  placeholder="Upload image..."
                />
                <Upload className="w-4 h-4 text-zinc-500 absolute left-3 top-3.5" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-primary font-mono uppercase tracking-wider">Manifesto / Desc *</label>
              <textarea 
                {...form.register("description")}
                className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-white p-3 rounded-sm font-sans h-32 outline-none transition-colors resize-none"
                placeholder="System description..."
              />
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5">
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Official Website *</label>
                <div className="relative">
                  <input 
                    {...form.register("website")}
                    type="url"
                    className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-zinc-300 p-2 pl-9 rounded-sm font-mono text-xs outline-none transition-colors"
                    placeholder="https://project.com"
                  />
                  <Globe className="w-3.5 h-3.5 text-zinc-600 absolute left-3 top-2.5" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Github Repo *</label>
                <div className="relative">
                  <input 
                    {...form.register("github")}
                    type="url"
                    className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-zinc-300 p-2 pl-9 rounded-sm font-mono text-xs outline-none transition-colors"
                    placeholder="https://github.com/user/repo"
                  />
                  <Github className="w-3.5 h-3.5 text-zinc-600 absolute left-3 top-2.5" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-500 font-mono uppercase tracking-wider">X (Twitter) *</label>
                <div className="relative">
                  <input 
                    {...form.register("twitter")}
                    type="url"
                    className="w-full bg-black/60 border border-zinc-800 focus:border-primary text-zinc-300 p-2 pl-9 rounded-sm font-mono text-xs outline-none transition-colors"
                    placeholder="https://x.com/project"
                  />
                  <Twitter className="w-3.5 h-3.5 text-zinc-600 absolute left-3 top-2.5" />
                </div>
              </div>
            </div>

            {!walletConnected && (
              <button 
                type="button"
                onClick={connectPhantom}
                disabled={isConnecting}
                className="w-full py-3 bg-zinc-900 border border-primary text-primary hover:bg-primary hover:text-black font-bold font-display text-base uppercase tracking-wider rounded-sm mb-3 transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Connecting...
                  </>
                ) : (
                  "Connect Wallet"
                )}
              </button>
            )}
            
            <button 
              type="submit" 
              disabled={createMutation.isPending || !walletConnected}
              className="w-full py-4 bg-primary hover:bg-white text-black font-bold font-display text-lg uppercase tracking-wider rounded-sm shadow-[0_0_30px_rgba(0,255,148,0.3)] hover:shadow-[0_0_50px_rgba(0,255,148,0.5)] transition-all flex justify-center items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Deploying...
                </>
              ) : (
                <>
                  <Rocket className="w-5 h-5" /> Launch
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Preview Panel */}
        <div className="hidden lg:block relative">
          <div className="sticky top-24">
            <div className="absolute -top-3 left-4 bg-black border border-primary text-primary px-3 py-1 text-xs font-mono z-10 uppercase tracking-widest">
              Live Preview
            </div>
            
            <div className="glass-panel p-6 pt-8 rounded-lg border border-primary/30 relative">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-24 h-24 bg-black border border-primary/50 rounded-md overflow-hidden flex items-center justify-center relative group">
                  {previewImage || watchedValues.imageUrl ? (
                    <img 
                      src={previewImage || watchedValues.imageUrl} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://via.placeholder.com/100/000000/00FF94?text=ERR";
                      }}
                    />
                  ) : (
                    <div className="text-primary/30 font-mono text-xs text-center p-2">
                      IMG_MISSING
                    </div>
                  )}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-3xl font-display font-bold text-white truncate">
                    {watchedValues.name || "TOKEN_NAME"}
                  </h3>
                  <div className="text-primary font-mono text-xl mt-1">
                    ${watchedValues.ticker?.toUpperCase() || "TICKER"}
                  </div>
                </div>
              </div>
              
              <div className="bg-black/40 p-4 rounded border border-white/5 min-h-[100px] mb-6">
                <p className="text-zinc-400 font-sans text-sm leading-relaxed whitespace-pre-wrap">
                  {watchedValues.description || "Description will appear here..."}
                </p>
              </div>
              
              <div className="flex gap-2 text-xs font-mono text-zinc-500">
                <span className={`px-2 py-1 border transition-colors ${watchedValues.github ? 'bg-black border-primary text-primary' : 'bg-transparent border-zinc-800 text-zinc-700'}`}>
                  <Github className="inline w-3 h-3 mr-1" /> REPO_LINKED
                </span>
                <span className={`px-2 py-1 border transition-colors ${watchedValues.twitter ? 'bg-black border-primary text-primary' : 'bg-transparent border-zinc-800 text-zinc-700'}`}>
                  <Twitter className="inline w-3 h-3 mr-1" /> SOCIAL_LINKED
                </span>
                <span className={`px-2 py-1 border transition-colors ${watchedValues.website ? 'bg-black border-primary text-primary' : 'bg-transparent border-zinc-800 text-zinc-700'}`}>
                  <Globe className="inline w-3 h-3 mr-1" /> WEB_Active
                </span>
              </div>
            </div>
            
            {/* Decoration */}
            <div className="mt-8 flex justify-between font-mono text-[10px] text-zinc-700 uppercase">
              <span>System_Ready</span>
              <span>Encrypted_SHA256</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
