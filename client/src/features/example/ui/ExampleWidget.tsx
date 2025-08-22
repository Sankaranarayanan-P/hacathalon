import React from 'react';
import ExampleCard from '../../../components/ExampleCard';
import { useMessages } from '../../../hooks/useMessages';

export const ExampleWidget: React.FC = () => {
  const { data, isLoading, isError } = useMessages();

  return (
    <ExampleCard title="Messages">
      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-600">Error loading messages.</p>}
      {data && (
        <ul className="list-disc pl-5">
          {data.map(m => <li key={m.id}>{m.text}</li>)}
        </ul>
      )}
    </ExampleCard>
  );
};

export default ExampleWidget;
