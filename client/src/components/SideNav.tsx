import React from 'react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

interface SideNavProps {
  className?: string;
}

const SideNav: React.FC<SideNavProps> = ({ className = '' }) => {
  const navItems: NavItem[] = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      ),
      label: 'Menu',
      href: '#',
      isActive: true
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      ),
      label: 'Reactive Work Orders',
      href: '/work-orders'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.4 20H9.6a.6.6 0 01-.6-.6V9.6c0-.33.27-.6.6-.6h9.8c.33 0 .6.27.6.6v9.8a.6.6 0 01-.6.6zm-8.8-1h8.2v-8.8h-8.2v8.8zM15.8 8H6a.6.6 0 01-.6-.6V4.6c0-.33.27-.6.6-.6h9.8c.33 0 .6.27.6.6v2.8a.6.6 0 01-.6.6zm-9.2-1h8.6V5H6.6v2z"/>
        </svg>
      ),
      label: 'Tasks',
      href: '/tasks'
    }
  ];

  return (
    <nav className={`bg-white border-r h-full py-4 flex flex-col ${className}`}>
      <div className="flex flex-col items-center gap-4">
        {navItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className={`p-3 rounded-lg transition-colors
              ${item.isActive 
                ? 'bg-blue-50 text-blue-600' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
              }
            `}
            title={item.label}
          >
            <span className="flex-shrink-0">{item.icon}</span>
          </a>
        ))}
      </div>

      {/* Add button at the bottom */}
      <div className="mt-auto px-4 flex justify-center">
        <button 
          className="p-3 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors"
          title="Add New Item"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default SideNav;
