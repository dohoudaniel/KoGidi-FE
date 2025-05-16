
import { ReactNode } from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

const FeatureCard = ({ title, description, icon, className = "" }: FeatureCardProps) => {
  return (
    <div className={`bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-neutral-light/50 ${className}`}>
      <div className="h-12 w-12 rounded-lg flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-kogidi-dark">
        {title}
      </h3>
      <p className="text-kogidi-dark/70">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
