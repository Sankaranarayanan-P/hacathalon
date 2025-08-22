import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="py-10 text-center">
      <h1 className="mb-4 text-3xl font-bold">404</h1>
      <p className="mb-6 text-gray-600">Page not found.</p>
      <Link to="/" className="text-blue-600 underline">Go Home</Link>
    </div>
  );
};

export default NotFoundPage;
