
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

const FeatureCard = ({ title, description, icon, className }: FeatureCardProps) => {
  return (
    <motion.div 
      className={cn(
        "p-6 rounded-xl border transition-all duration-300 hover:shadow-lg",
        className
      )}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="mb-4">
        <motion.div 
          className="inline-block p-2 rounded-lg bg-kogidi-teal/10"
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
      </div>
      <h3 className="text-xl font-semibold mb-2 text-kogidi-dark">{title}</h3>
      <p className="text-kogidi-dark/70">{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
