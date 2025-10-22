import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../../Components/Footer/Footer';
import Navbar from '../../Components/Header/Navbar';

const Root = () => {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);

        const timer = setTimeout(() => {
            setLoading(false);
        }, 200);

        return () => clearTimeout(timer);
    }, [location]);


    return (
        <div className='md:max-w-3/4 mx-auto'>
            <Navbar />

            {loading ? (<p className='text-center text-gray-500 my-10'>...Loading...</p>
            ) : (<Outlet /> )}

            <Footer />
        </div>
    );
};

export default Root;
