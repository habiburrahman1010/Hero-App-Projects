import React from 'react';
import { Link } from 'react-router-dom';
import errorImg from '../../assets/App-Error.png'

const NoApp = () => {
    return (
        <div>
            <div className="text-center mt-20">
                <img className='mx-auto' src={errorImg} alt="" />
                <h1 className="text-3xl font-bold">OPPS!! APP NOT FOUND</h1>
                <p className="mt-4">The App you are requesting is not found on our system.  please try another apps</p>
                <Link to="/apps"><button className='btn my-10 bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white'>Go Back</button></Link>
            </div>

        </div>
    );
};

export default NoApp;