import { motion } from "framer-motion";

export const BackgroundOrbs = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid animate-grid-fade" />
      <motion.div
        className="orb animate-orb-float"
        style={{
          top: "-10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, hsl(var(--neon-cyan) / 0.6), transparent 70%)",
        }}
      />
      <motion.div
        className="orb animate-orb-float-delay"
        style={{
          bottom: "-15%",
          right: "-10%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, hsl(var(--neon-purple) / 0.5), transparent 70%)",
        }}
      />
      <motion.div
        className="orb"
        style={{
          top: "40%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, hsl(var(--neon-blue) / 0.35), transparent 70%)",
          animation: "orb-float 20s ease-in-out infinite",
          animationDelay: "-8s",
        }}
      />
    </div>
  );
};
