import React, { useState, useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import SingleApp from "../singleApp/SingleApp";

const AllApps = () => {
  const data = useLoaderData();
  const navigate = useNavigate();

  const [searchKey, setSearchKey] = useState('');
  const [filteredApps, setFilteredApps] = useState(data);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const filtered = data.filter(app =>
        app.title.toLowerCase().includes(searchKey.toLowerCase())
      );
      setFilteredApps(filtered);
      setLoading(false);

      if (searchKey !== '' && filtered.length === 0) {
        navigate('/no-apps-found');
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [searchKey, data, navigate]);

  return (
    <div className="max-w-[1400px] mx-auto py-10">
      <h3 className="text-3xl font-bold my-6 text-center">Our All Applications</h3>
      <p className="text-center mb-6">Explore All Apps on the Market developed by us. We code for Millions</p>

      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-700">
          Total Apps: {data.length}
        </h3>
      </div>

      <div className="flex justify-end mb-6 gap-2">
        <input
          type="text"
          placeholder="Search by app name"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          className="border rounded px-3 py-2 w-64"
        />
      </div>
      
      {loading && <p className="text-center text-gray-500 mb-4">...Loading...</p>}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filteredApps.map((singleApp) => (
          <SingleApp
            key={singleApp.id}
            singleApp={singleApp}
            onClick={() => navigate(`/appdetails/${singleApp.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default AllApps;
