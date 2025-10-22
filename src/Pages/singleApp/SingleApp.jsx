import React from 'react';
import { Link } from 'react-router-dom';
import downloadIcon from '../../assets/icon-downloads.png';
import iconRating from '../../assets/icon-ratings.png';

const SingleApp = ({ singleApp }) => {
  const { image, title, companyName, ratingAvg, downloads, id } = singleApp;

  return (
    <Link to={`/appdetails/${id}`}>
      <div className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
        <img
          src={image}
          alt={title}
          className="mx-auto mb-2 object-contain rounded-xl"
        />
        <h2 className="font-bold text-lg my-4">
          {title}: {companyName}
        </h2>
        <div className="flex justify-between">
          <p className="flex items-center text-[#00D390] gap-2">
            <img className="w-5 h-5" src={downloadIcon} alt="Downloads" />
            {ratingAvg}
          </p>
          <p className="flex items-center text-[#FF8811] gap-2">
            <img className="w-5 h-5" src={iconRating} alt="Rating" />
            {downloads}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default SingleApp;
