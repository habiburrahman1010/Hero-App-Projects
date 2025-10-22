import React, { useState, useEffect } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import iconDown from "../../assets/icon-downloads.png";
import iconRating from "../../assets/icon-ratings.png";
import iconReview from "../../assets/icon-review.png";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Appdetails = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const appId =String(id);

    const singleApp = data.find(app => String(app.id) === appId);

    const ratingsData = singleApp.ratings.map(r => ({
        name: r.name,
        value: r.count
    }));

    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        const savedApps = JSON.parse(localStorage.getItem('installedApps'));
        const alreadyInstalled = savedApps.some(app => String(app.id )=== String(singleApp.id));
        setIsInstalled(alreadyInstalled);
    }, [singleApp.id]);

    const handleInstall = () => {
        const savedApps = JSON.parse(localStorage.getItem('installedApps')) ;
        const alreadyInstalled = savedApps.some(app => String(app.id) === String(singleApp.id));

        if (!alreadyInstalled) {
            savedApps.push(singleApp);
            localStorage.setItem('installedApps', JSON.stringify(savedApps));
            setIsInstalled(true);
            toast("App installed"); 
        }
    };

    return (
        <div className="max-w-[1200px] mx-auto p-6 bg-white shadow rounded-xl">
            <div className="flex flex-col md:flex-row items-center gap-6 border-b pb-6">
                <img src={singleApp.image} alt={singleApp.title} className="w-28 h-28 object-contain rounded-xl" />
                <div>
                    <h2 className="text-2xl font-bold">{singleApp.title}</h2>
                    <p className="text-gray-600 mb-3">
                        by <span className="text-blue-600">{singleApp.companyName}</span>
                    </p>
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

                    <button
                        onClick={handleInstall}
                        disabled={isInstalled}
                        className={`mt-4 font-semibold py-2 px-4 rounded-lg ${isInstalled ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
                    >
                        {isInstalled ? 'Installed' : `Install Now (${singleApp.size} MB)`}
                    </button>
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

            <div className="mt-10 border-t pt-6">
                <h2 className="text-2xl font-semibold mb-2">Description</h2>
                <p className="text-gray-700">{singleApp.description}</p>
            </div>

            <ToastContainer position="top-right" autoClose={2000} />
        </div>
    );
};

export default Appdetails;
