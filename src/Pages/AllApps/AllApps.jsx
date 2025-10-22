import React from "react";
import { useLoaderData } from "react-router-dom"; 
import SingleApp from "../singleApp/SingleApp";  

const AllApps = () => {
  const data = useLoaderData();
  console.log(data);

  return (
    <div className="max-w-[1400px] mx-auto py-10">
      <h3 className="text-3xl font-bold my-6 text-center">Our All Applications</h3>
      <p className="text-center mb-8">Explore All Apps on the Market developed by us. We code for Millions</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {data.map((singleApp) => (
          <SingleApp key={singleApp.id} singleApp={singleApp}/>
        ))}
      </div>
    </div>
  );
};

export default AllApps;
