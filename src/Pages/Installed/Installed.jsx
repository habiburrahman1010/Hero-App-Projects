import React, { useEffect, useState } from 'react';
import iconDown from "../../assets/icon-downloads.png";
import iconRating from "../../assets/icon-ratings.png";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Installed = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('installedApps'));
    setInstalledApps(saved);
  }, []);

  const handleUninstall = (id, title) => {
    const updated = installedApps.filter(app => app.id !== id);
    setInstalledApps(updated);
    localStorage.setItem('installedApps', JSON.stringify(updated));
    toast(`${title} uninstalled`);
  };

  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortOrder === 'asc') return a.size - b.size;
    if (sortOrder === 'desc') return b.size - a.size;
    return 0;
  });

  return (
    <div className="max-w-[1000px] mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Your Installed Apps</h2>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded px-2 py-1"
        >
          <option value="none">Sort by size</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>

      {sortedApps.length === 0 ? (
        <p className="text-center text-gray-500">No apps installed</p>
      ) : (
        sortedApps.map(app => (
          <div key={app.id} className="flex justify-between items-center p-4 shadow-sm bg-white rounded-lg mb-2">
            <div className="flex items-center gap-4">
              <img src={app.image} alt={app.title} className="w-14 h-14 object-contain rounded-md" />
              <div>
                <h3 className="font-semibold">{app.title}</h3>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span><img src={iconDown} alt="" />{app.downloads}</span>
                  <span><img src={iconRating} alt="" />{app.ratingAvg}</span>
                  <span>{app.size} MB</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleUninstall(app.id, app.title)}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Uninstall
            </button>
          </div>
        ))
      )}

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Installed;
