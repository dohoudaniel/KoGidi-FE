
import { ReactNode } from 'react';

interface UserStoryProps {
  name: string;
  role: string;
  image: ReactNode;
  quote: string;
  benefit: string;
}

const UserStory = ({ name, role, image, quote, benefit }: UserStoryProps) => {
  return (
    <div className="kogidi-card p-6">
      <div className="flex flex-col items-center text-center mb-4">
        <div className="mb-4 w-24 h-24">
          {image}
        </div>
        <div>
          <h4 className="font-semibold text-lg text-kogidi-dark">{name}</h4>
          <p className="text-kogidi-dark/70 text-sm">{role}</p>
        </div>
      </div>
      
      <blockquote className="relative text-kogidi-dark/80 italic mb-4 px-4">
        <span className="absolute -top-2 -left-1 text-4xl text-kogidi-gold font-serif">"</span>
        <p className="relative z-10">{quote}</p>
        <span className="absolute -bottom-4 -right-1 text-4xl text-kogidi-gold font-serif">"</span>
      </blockquote>
      
      <div className="bg-kogidi-green/10 rounded-md p-3 text-sm">
        <p className="text-kogidi-green font-medium">✓ {benefit}</p>
      </div>
    </div>
  );
};

export default UserStory;
