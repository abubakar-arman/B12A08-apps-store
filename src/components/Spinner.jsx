import React from 'react';

const Spinner = () => {
    return (
        <div className='flex items-center justify-center
        min-h-[calc(100vh-400px)]'>
            <span className="loading loading-bars loading-xl"></span>
        </div>
    );
};

export default Spinner;