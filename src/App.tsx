import React from 'react';
import Navbar from './components/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to IIIT Nagpur</h1>
          {/* Add your main content here */}
        </div>
      </main>
    </div>
  );
}

export default App;