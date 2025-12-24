import { useState } from "react";
import { Background } from "@/components/Background";
import { Nav } from "@/components/Nav";
import { CreateForm } from "@/components/CreateForm";
import { LaunchCard } from "@/components/LaunchCard";
import { useLaunches } from "@/hooks/use-launches";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Globe, Twitter, Shield, Code, Activity, Radar, ArrowDown, ExternalLink } from "lucide-react";
import { type Launch } from "@shared/schema";

type ViewState = "landing" | "create" | "trenches";

export default function Home() {
  const [view, setView] = useState<ViewState>("landing");
  const { data: launches, isLoading } = useLaunches();

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollTo = (id: string) => {
    if (view !== "landing") {
      setView("landing");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filter launches for trenches view
  const newLaunches = launches?.filter(l => l.status === 'new') || [];
  const graduatingLaunches = launches?.filter(l => l.status === 'graduating') || [];
  const migratedLaunches = launches?.filter(l => l.status === 'migrated') || [];

  return (
    <div className="min-h-screen text-white font-sans selection:bg-primary/30">
      <Background />
      <Nav currentView={view} onNavigate={(v) => handleNavigate(v as ViewState)} onScrollTo={handleScrollTo} />

      <main className="pt-20">
        <AnimatePresence mode="wait">
          
          {/* LANDING VIEW */}
          {view === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <section className="min-h-[90vh] flex items-center justify-center px-6 relative">
                <div className="text-center max-w-5xl relative z-10">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded border border-primary/30 bg-black/50 backdrop-blur text-primary text-xs font-mono mb-8 neon-box">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#00FF94]"></span>
                    SYSTEM ONLINE: SOLANA MAINNET
                  </div>
                  
                  <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-none font-display">
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-primary neon-text">
                      COMMIT CODE
                    </span>
                    <span className="block text-white opacity-90 drop-shadow-lg">
                      NOT CRIME
                    </span>
                  </h1>
                  
                  <p className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light">
                    The utility-first launchpad for real builders.<br />
                    <span className="text-primary font-mono bg-black/40 px-2 py-1 rounded mt-2 inline-block text-sm md:text-base border border-primary/20">
                      git push origin launch --force
                    </span>
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button 
                      onClick={() => handleNavigate('create')} 
                      className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-white text-black font-bold font-display text-xl uppercase tracking-wider rounded-sm shadow-[0_0_30px_rgba(0,255,148,0.4)] hover:shadow-[0_0_60px_rgba(0,255,148,0.6)] hover:-translate-y-1 transition-all duration-300"
                    >
                      INITIALIZE_TOKEN
                    </button>
                    <button 
                      onClick={() => handleNavigate('trenches')} 
                      className="w-full sm:w-auto px-10 py-5 bg-transparent border border-zinc-700 hover:border-primary text-white hover:text-primary font-mono text-lg rounded-sm transition-all duration-300 hover:bg-primary/5"
                    >
                      VIEW_TRENCHES
                    </button>
                  </div>

                  <div 
                    onClick={() => handleScrollTo('criteria')}
                    className="mt-24 animate-bounce text-zinc-600 font-mono text-xs cursor-pointer hover:text-primary transition-colors flex flex-col items-center gap-2"
                  >
                    SCROLL_DOWN
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>
              </section>

              <section id="criteria" className="py-32 px-6 border-t border-zinc-900/50 bg-black/20 backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
                <div className="max-w-7xl mx-auto relative z-10">
                  <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white text-center font-mono uppercase tracking-widest">
                    <span className="text-primary">System_</span>Requirements
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { icon: Github, title: "Public_Repo", desc: "Source code must be public. Private repos are rejected instantly by the validator." },
                      { icon: Globe, title: "Live_Deploy", desc: "Vaporware is not allowed. A functional website URL returning 200 OK is mandatory." },
                      { icon: Activity, title: "Social_Proof", desc: "Active communication channels are required. Silent devs get flagged as suspicious." },
                      { icon: Shield, title: "Auto_Safety", desc: "Mint authority revoked automatically. Liquidity locked via smart contract." }
                    ].map((item, i) => (
                      <div key={i} className="glass-panel p-8 hover:border-primary/50 transition-all duration-300 group rounded-lg hover:-translate-y-1">
                        <item.icon className="w-10 h-10 text-zinc-600 group-hover:text-primary mb-6 transition-colors duration-300" />
                        <h3 className="text-2xl font-bold text-white mb-2 font-mono group-hover:text-primary transition-colors">{item.title}</h3>
                        <p className="text-zinc-400 font-light">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="docs" className="py-32 px-6 border-t border-zinc-900/50 bg-black/60">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white font-mono flex items-center gap-3">
                    <Code className="text-primary" /> Documentation_v1.0
                  </h2>
                  <div className="prose prose-invert prose-lg text-zinc-400 font-mono max-w-none">
                    <p className="mb-4 flex items-start gap-3">
                      <span className="text-primary shrink-0 mt-1">&gt;</span> 
                      <span>GitPad initializes a fair-launch environment by filtering inputs through strict validation logic. We ensure only committed code gets funded.</span>
                    </p>
                    <p className="mb-4 flex items-start gap-3">
                      <span className="text-primary shrink-0 mt-1">&gt;</span> 
                      <span>Unlike other pump funnels, we prioritize code visibility and developer accountability. Scammers hate us. Builders love us.</span>
                    </p>
                    <div className="mt-8 p-6 border border-zinc-800 bg-black rounded relative group cursor-pointer hover:border-primary/30 transition-colors">
                      <div className="absolute top-2 right-2 text-[10px] text-zinc-600 uppercase">Click to copy</div>
                      <code className="text-primary text-lg">$ npm install -g gitpad-cli</code>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* CREATE VIEW */}
          {view === "create" && (
            <CreateForm 
              onBack={() => handleNavigate('landing')} 
              onSuccess={() => handleNavigate('trenches')} 
            />
          )}

          {/* TRENCHES VIEW */}
          {view === "trenches" && (
            <motion.div
              key="trenches"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen px-4 md:px-6 pt-8 pb-20"
            >
              <div className="max-w-[1800px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-zinc-800 pb-4 bg-black/40 p-6 rounded-t-lg backdrop-blur-sm">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 font-display tracking-widest">
                      THE_TRENCHES
                    </h1>
                    <p className="text-zinc-500 font-mono text-xs flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      REALTIME_FEED :: MAINNET_BETA
                    </p>
                  </div>
                  <button 
                    onClick={() => handleNavigate('create')} 
                    className="mt-4 md:mt-0 px-6 py-2 bg-zinc-900 border border-primary text-primary hover:bg-primary hover:text-black transition-all font-mono text-sm font-bold uppercase"
                  >
                    + Deploy_New
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto">
                  {/* New Deployments Column */}
                  <div className="flex flex-col border border-zinc-800 bg-black/40 backdrop-blur-sm rounded-lg min-h-[500px]">
                    <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 rounded-t-lg">
                      <span className="font-bold text-white font-mono tracking-wider">NEW_DEPLOYMENTS</span>
                      <span className="text-primary text-[10px] font-mono border border-primary/30 px-2 py-0.5 rounded bg-primary/10 animate-pulse">LIVE</span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                      {isLoading ? (
                        <div className="flex items-center justify-center h-40 text-primary">
                           <span className="loading loading-spinner loading-md">Loading...</span>
                        </div>
                      ) : newLaunches.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-30 min-h-[300px]">
                          <Radar className="w-16 h-16 mb-4 text-primary animate-spin-slow" />
                          <span className="font-mono text-xs tracking-widest">SCANNING_BLOCKS...</span>
                        </div>
                      ) : (
                        newLaunches.map((launch) => (
                          <LaunchCard key={launch.id} launch={launch} />
                        ))
                      )}
                    </div>
                  </div>

                  {/* Graduating Column */}
                  <div className="flex flex-col border border-zinc-800 bg-black/20 rounded-lg min-h-[300px]">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/30 rounded-t-lg">
                      <span className="font-bold text-zinc-300 font-mono tracking-wider">GRADUATING</span>
                    </div>
                    <div className="flex-1 p-4 space-y-4">
                      {graduatingLaunches.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-zinc-600">
                          <span className="font-mono text-xs">NO_DATA</span>
                        </div>
                      ) : (
                        graduatingLaunches.map((launch) => (
                          <LaunchCard key={launch.id} launch={launch} />
                        ))
                      )}
                    </div>
                  </div>

                  {/* Migrated Column */}
                  <div className="flex flex-col border border-zinc-800 bg-black/20 rounded-lg min-h-[300px]">
                    <div className="p-4 border-b border-zinc-800 bg-zinc-900/30 rounded-t-lg">
                      <span className="font-bold text-zinc-500 font-mono tracking-wider">MIGRATED_TO_RAYDIUM</span>
                    </div>
                    <div className="flex-1 p-4 space-y-4">
                      {migratedLaunches.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-zinc-700">
                          <ExternalLink className="w-8 h-8 mb-2 opacity-20" />
                          <span className="font-mono text-xs">NO_MIGRATIONS_YET</span>
                        </div>
                      ) : (
                        migratedLaunches.map((launch) => (
                          <LaunchCard key={launch.id} launch={launch} />
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-black/90 border-t border-zinc-900 py-8 text-center relative z-10 mt-auto">
        <div className="text-zinc-600 font-mono text-xs">
          <p className="mb-2">GITPAD_SYSTEMS © 2025</p>
          <div className="flex justify-center gap-6 mt-4 text-lg">
            <a href="https://github.com/heil-kaizen/GitPad" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            <a href="https://x.com/EphraimEzenwa" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
