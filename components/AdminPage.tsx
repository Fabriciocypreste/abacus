import React from 'react';

const AdminPage: React.FC = () => {
  return (
    <div className="p-4 md:p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Configuration</h2>
        <p className="text-gray-400">
          This is the admin page. Functionality to manage the application settings and content will be available here.
        </p>
        {/* Example: Displaying the IPTV list URL */}
        <div className="mt-6">
            <label className="block text-sm font-medium text-gray-300">
                Current Movie List URL
            </label>
            <input 
                type="text"
                readOnly
                value="https://chemorena.com/filmes/filmes.txt"
                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            <p className="mt-2 text-xs text-gray-500">
                This value is currently hardcoded. Future updates will allow editing it from this panel.
            </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
