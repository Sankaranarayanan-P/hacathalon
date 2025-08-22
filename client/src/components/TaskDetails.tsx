import React from 'react';

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-500">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const AdhocIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-500">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
);

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-600">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
);

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-600">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
);

const ParentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2">
       <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
       <path d="M17.5 12H22" />
       <path d="M12 6.5V2" />
       <path d="M6.5 12H2" />
       <path d="M12 17.5V22" />
    </svg>
);

const LinkedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"/>
    </svg>
);

const ChildIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mr-2">
        <path d="M12 3v8" />
        <path d="M9 7l3 4 3-4" />
        <path d="M12 13a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
    </svg>
);

const Avatar = ({ alt }: { alt: string }) => (
    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">
        {alt.substring(0, 2).toUpperCase()}
    </div>
);

const TaskDetails: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full max-w-md">
      <div className="border-b pb-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Description & category</h2>
          <button className="text-gray-500 hover:text-gray-700">
            <EditIcon />
          </button>
        </div>
        <p className="text-gray-600 mb-4">
          I noticed some loose electrical wires hanging near the park entrance. It could be a danger for everyone.
        </p>
        <div className="flex items-start gap-4">
          <AdhocIcon />
          <div>
            <span className="text-gray-800 font-medium">Adhoc service request</span>
            <div className="flex flex-wrap gap-x-2 text-gray-500">
              <span>Repairs</span>
              <span>/</span>
              <span>Water leaks</span>
              <span>/</span>
              <span>Pipe repairs</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b pb-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Assigned to</h2>
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800">
            <BellIcon />
            Send reminder
          </button>
        </div>
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <div className="flex -space-x-2 mr-2">
                    <Avatar alt="Samuel Alex" />
                    <Avatar alt="User 2" />
                    <Avatar alt="User 3" />
                </div>
                <span className="text-sm text-gray-800">Samuel Alex (Me) & 2 others</span>
            </div>
            <a href="#" className="text-sm font-medium text-blue-600 hover:underline">Claim task</a>
        </div>
      </div>

      <div className="border-b pb-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Relations</h2>
          <button className="text-gray-500 hover:text-gray-700">
            <PlusIcon />
          </button>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm hover:bg-gray-200">
            <ParentIcon /> 1 parent
          </button>
          <button className="flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm hover:bg-gray-200">
            <LinkedIcon /> 1 linked
          </button>
          <button className="flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm hover:bg-gray-200">
            <ChildIcon /> 2 child
          </button>
        </div>
      </div>

      <div className="border-b pb-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Observers</h2>
          <button className="text-gray-500 hover:text-gray-700">
            <PlusIcon />
          </button>
        </div>
        <div className="flex items-center">
            <div className="flex -space-x-2 mr-2">
                <Avatar alt="Gerald S Smith" />
                <Avatar alt="User 4" />
                <Avatar alt="User 5" />
            </div>
            <span className="text-sm text-gray-800">Gerald S Smith & 2 others</span>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Insights</h2>
        <div className="flex justify-between text-sm">
            <div className="text-gray-500">Total work hours</div>
            <div className="text-gray-800 font-medium">--</div>
        </div>
        <div className="flex justify-between text-sm mt-2">
            <div className="text-gray-500">Total cost</div>
            <div className="text-gray-800 font-medium">--</div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
