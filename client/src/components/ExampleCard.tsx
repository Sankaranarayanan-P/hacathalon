import React from 'react';

interface ExampleCardProps {
  title: string;
  children?: React.ReactNode;
}

const ExampleCard: React.FC<ExampleCardProps> = ({ title, children }) => (
  <div className="rounded border bg-white p-4 shadow-sm">
    <h2 className="mb-2 font-semibold">{title}</h2>
    {children}
  </div>
);

export default ExampleCard;
