import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';


import iconDown from "../../assets/icon-downloads.png";
import iconRating from "../../assets/icon-ratings.png";
import iconReview from "../../assets/icon-review.png";
import { Link } from 'react-router';


const Appdetails = () => {
  const data = useLoaderData();
  const { id } = useParams();

  const appId = parseInt(id);
  const singleApp = data.find(app => app.id === appId);

  

  
  const ratingsData = singleApp.ratings.map(rating => ({
    name: rating.name,
    value: rating.count
  }))

  return (
    <div className="max-w-[1200px] mx-auto p-6 bg-white shadow rounded-xl">
      <div className="flex flex-col md:flex-row items-center gap-6 border-b pb-6">
        <img src={singleApp.image} alt={singleApp.title} className="w-28 h-28 object-contain rounded-xl" />
        <div>
          <h2 className="text-2xl font-bold">{singleApp.title}</h2>
          <p className="text-gray-600 mb-3">by <span className="text-blue-600">{singleApp.companyName}</span></p>
          <div className="flex flex-wrap gap-6 text-center">
            <div>
                <img src={iconDown} alt="" />
              <p className="text-gray-500 text-sm">Downloads</p>
              <h3 className="text-xl font-bold">{singleApp.downloads}</h3>
            </div>
            <div>
                <img src={iconRating} alt="" />
              <p className="text-gray-500 text-sm">Average Ratings</p>
              <h3 className="text-xl font-bold text-yellow-500">{singleApp.ratingAvg}</h3>
            </div>
            <div>
                <img src={iconReview} alt="" />
              <p className="text-gray-500 text-sm">Total Reviews</p>
              <h3 className="text-xl font-bold text-purple-500">{singleApp.reviews}</h3>
            </div>
          </div>


         <Link to={'/installed'}>
          <button className="btn mt-3 bg-green-500 text-white px-4 py-2 rounded-lg">
            Install Now ({singleApp.size} MB)
          </button>
         </Link>

        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-4">Ratings</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart layout="vertical" data={ratingsData}>
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar dataKey="value" fill="#FF8800" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>


      <h2 className='border-b-1 mt-10'></h2>

      <div>
        <h2 className='text-2xl font-semibold mt-10'>Description</h2>
        <p>{singleApp.description}</p>
      </div>
    </div>





    

  );
};

export default Appdetails;
