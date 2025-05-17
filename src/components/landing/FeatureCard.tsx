
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
  delay?: number;
}

const FeatureCard = ({ title, description, icon, className, delay = 0 }: FeatureCardProps) => {
  return (
    <motion.div 
      className={cn(
        "p-6 rounded-xl border transition-all duration-300 hover:shadow-lg bg-white",
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.5, 
        delay: delay * 0.1, 
        type: "spring", 
        stiffness: 100 
      }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)", 
        background: "linear-gradient(to bottom right, white, #f5f5f5)" 
      }}
    >
      <motion.div 
        className="mb-4"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay * 0.1 + 0.2 }}
      >
        <motion.div 
          className="inline-block p-3 rounded-lg bg-kogidi-light"
          whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
      </motion.div>
      <motion.h3 
        className="text-xl font-semibold mb-2 text-kogidi-dark"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: delay * 0.1 + 0.3 }}
      >
        {title}
      </motion.h3>
      <motion.p 
        className="text-kogidi-dark/70"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay * 0.1 + 0.4 }}
      >
        {description}
      </motion.p>
    </motion.div>
  );
};

export default FeatureCard;
