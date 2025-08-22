import React from 'react';
import { CompanyLogoProps } from './Header.types';

const CompanyLogo: React.FC<CompanyLogoProps> = ({ name = "Accutron Inc.", imageUrl }) => {
  return (
    <div className="flex items-center gap-2">
      {imageUrl ? (
        <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-white/10">
          <img 
            src={imageUrl}
            alt={`${name} logo`}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="h-8 w-8 rounded-full bg-header-accent flex items-center justify-center border-2 border-white/10">
          <span className="text-white font-bold text-sm">{name.charAt(0)}</span>
        </div>
      )}
      <span className="text-white font-medium">{name}</span>
    </div>
  );
};

export default CompanyLogo;
