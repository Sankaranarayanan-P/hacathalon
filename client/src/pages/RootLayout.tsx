import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const RootLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-5xl items-center gap-4 p-4">
          <NavLink to="/" className={({ isActive }) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-blue-600'}>
            Home
          </NavLink>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 p-4">
        <Outlet />
      </main>
      <footer className="border-t bg-white p-4 text-center text-xs text-gray-500">&copy; {new Date().getFullYear()} Hacathalon</footer>
    </div>
  );
};

export default RootLayout;
