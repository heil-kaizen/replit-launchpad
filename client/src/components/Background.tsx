import { motion } from "framer-motion";

export function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#020202]">
      {/* Aura Blobs */}
      <motion.div 
        className="absolute top-[20%] left-[30%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[80px] opacity-20"
        style={{ background: "radial-gradient(circle, rgba(0, 255, 148, 0.4) 0%, transparent 70%)" }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute bottom-[20%] right-[20%] w-[40vw] h-[40vw] rounded-full mix-blend-screen filter blur-[60px] opacity-10"
        style={{ background: "radial-gradient(circle, rgba(0, 200, 255, 0.4) 0%, transparent 70%)" }}
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />
    </div>
  );
}
