import React from 'react';
import SingleApp from '../singleApp/SingleApp';
import { Link } from 'react-router';

const Apps = ({ data }) => {
    console.log(data);

      const links = <>

      <Link to='/apps'  onClick={() => window.scrollTo(0, 0)}> <li className='m-2  w-[140px] btn  text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] "'>Show All</li></Link>

    

      
      </>

    return (
        <div>
            <h2 className="font-bold text-4xl mb-2 text-center p-4 mt-6">Trending Apps</h2>
            <p className="mb-6 text-center ">Explore All Trending Apps on the Market developed by us</p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {data.map((singleApp) => (
                    <SingleApp key={singleApp.id} singleApp={singleApp} />
                ))}

                 
            </div>

            <div className='flex justify-center my-6'> {links}</div>
        </div>
    );
};

export default Apps;





