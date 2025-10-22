import React from 'react';
import { Link } from 'react-router-dom'; 
import FoundImage from '../../assets/error-404.png';

const Error = () => {
    return (
        <div className="text-center mt-20">
            <img src={FoundImage} alt="404 Not Found" className="mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-red-500 mb-2">Oops, page not found!</h2>
            <p className="text-gray-700 mb-6">The page you are looking for is not available.</p>
            <Link to="/">
                <button className='btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded'>
                    Go Back
                </button>
            </Link>
        </div>
    );
};

export default Error;
