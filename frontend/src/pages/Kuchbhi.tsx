import React, { useState } from 'react';

// Functional component
const Kuchbhi: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        🚀 Welcome to My React + TypeScript Page!
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Click the button to increase the counter:
      </p>
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
        <p className="text-3xl font-semibold mb-4">Count: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-3 bg-blue-500 text-white rounded-2xl text-lg hover:bg-blue-600 transition"
        >
          Increment
        </button>
      </div>
    </div>
  );
};

export default Kuchbhi;
