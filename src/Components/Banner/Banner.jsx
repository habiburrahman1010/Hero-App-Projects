import React from 'react';

import bannerImage from '../../assets/hero.png';
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";


const Banner = () => {
    return (
        <div>

            <div className='text-center my-6'>
                <h2 className='font-bold text-5xl'>We Build <span className='bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>Productive</span> Apps</h2>
                <p className='my-8 w-3/4 mx-auto'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

                <a href='https://play.google.com/store/games?hl=en' target='blank'  className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-linear-to-r from-[#632EE3] to-[#9F62F2]  text-white mb-6"><FaGooglePlay />
                    Google Play</a>
                <a href='https://www.apple.com/app-store/' target='blank'   className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-linear-to-r from-[#632EE3] to-[#9F62F2]  text-white  mb-6"><FaAppStoreIos />
                    App Store</a>
            </div>

            <div className=' flex justify-center'>
                <img src={bannerImage} alt="" />
            </div>

            <div className=' p-10 bg-linear-to-r from-[#632EE3] to-[#9F62F2]  text-white'>
                <h2 className='text-center font-bold text-4xl my-5'>Trusted by Millions, Built for You</h2>

                <div className='flex flex-col md:flex-row items-start justify-between md:mx-36 gap-5'>
                    <div>
                        <p>Total Downloads</p>
                        <h2 className='text-4xl font-bold my-3'>29.6M</h2>
                        <p>21% more than last month</p>
                    </div>

                    <div>
                        <p>Total Reviews</p>
                        <h2 className='text-4xl font-bold my-3'>906K</h2>
                        <p>46% more than last month</p>
                    </div>

                    <div>
                        <p>Active Apps</p>
                        <h2 className='text-4xl font-bold my-3'>132+</h2>
                        <p>132+</p>
                    </div>


                </div>


            </div>

        </div>
    );
};

export default Banner;