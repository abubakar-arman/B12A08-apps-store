import React from 'react';
import AppError from '../assets/App-Error.png'
import { useNavigate } from 'react-router';

const AppNotFound = () => {
    const navigate = useNavigate()
    // console.log('ll',location);
    const handleGoBack = () => {
        navigate(-1)
    }
    return (
        <div className='py-10 flex flex-col items-center justify-center gap-5'>
            <img src={AppError} alt="" />
            <h3 className="font-bold text-3xl">Oops! App not found!</h3>
            <p className="text-slate-600">The App you are requesting is not found on our system.  please try another apps</p>
            <button onClick={handleGoBack} className='btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white mt-3'>Go Back!</button>
        </div>
    );
};

export default AppNotFound;
