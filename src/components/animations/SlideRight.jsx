import { motion } from "framer-motion";

export default function SlideRight({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.9 }}
    >
      {children}
    </motion.div>
  );
}