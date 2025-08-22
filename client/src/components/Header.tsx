import React from 'react';
import { HeaderProps } from './Header.types';
import SearchBar from './SearchBar';
import CompanyLogo from './CompanyLogo';

const Header: React.FC<HeaderProps> = ({
  title = "Your App",
  logoUrl,
  logoAlt = "Logo",
  navigation = [],
  companyName = "Accutron Inc.",
  companyLogoUrl,
  className = "",
  onSearch
}) => {
  return (
    <header className={`bg-header-bg shadow-lg border-b border-gray-800 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-16 gap-8">
        {/* Logo and Title Section */}
        <div className="flex items-center space-x-3">
          {logoUrl ? (
            <img 
              src={logoUrl} 
              alt={logoAlt}
              className="h-8 w-8 object-contain"
            />
          ) : (
            <div className="h-8 w-8 bg-header-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{title.charAt(0)}</span>
            </div>
          )}
          <h1 className="text-header-text text-xl font-semibold tracking-tight hidden sm:block">
            {title}
          </h1>
        </div>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <SearchBar 
            onSearch={onSearch}
            placeholder="Search anything..."
            className="w-full"
          />
        </div>



        {/* Company Logo in trailing position */}
        <div className="flex items-center">
          <CompanyLogo 
            name={companyName}
            imageUrl={companyLogoUrl}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
