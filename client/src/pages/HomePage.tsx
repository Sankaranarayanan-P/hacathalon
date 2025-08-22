import React from 'react';
import { ExampleWidget } from '../features/example';

const HomePage: React.FC = () => {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome</h1>
        <p className="text-gray-600">Starter React + TypeScript + Vite + Tailwind + React Query template.</p>
      </div>
      <ExampleWidget />
    </section>
  );
};

export default HomePage;
