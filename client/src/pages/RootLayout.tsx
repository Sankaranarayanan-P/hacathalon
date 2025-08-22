import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header, SideNav } from '../components';

const RootLayout: React.FC = () => {

  const handleSearch = (query: string) => {
    console.log('Searching for:', query);
    // Implement your search logic here
  };

  return (
    <div className="flex min-h-screen">
      <SideNav className="w-16 fixed left-0 top-0 bottom-0" />
      <div className="flex-1 flex flex-col pl-16">
        <Header 
          title="Hacathalon"
          companyName="Accutron Inc."
          companyLogoUrl="https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg"
          onSearch={handleSearch}
        />
        <main className="flex-1 p-6 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <Outlet />
          </div>
        </main>
        <footer className="border-t bg-white p-4 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Hacathalon
        </footer>
      </div>
    </div>
  );
};

export default RootLayout;
