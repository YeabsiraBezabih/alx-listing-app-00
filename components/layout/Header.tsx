import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-800">Logo</h1>
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-600 hover:text-gray-800">Rooms</a>
          <a href="#" className="text-gray-600 hover:text-gray-800">Mansion</a>
          <a href="#" className="text-gray-600 hover:text-gray-800">Countryside</a>
          <a href="#" className="text-gray-600 hover:text-gray-800">Villa</a>
        </nav>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Sign In</button>
          <button className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">Sign Up</button>
        </div>
      </div>
    </header>
  );
};

export default Header;