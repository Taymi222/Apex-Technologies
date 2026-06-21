import { motion } from "framer-motion";

export default function FadeUp({
  children,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.2, // trigger when 20% of element is visible
      }}
      transition={{
        duration: 0.9,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}