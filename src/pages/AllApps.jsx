import React from 'react';
import { useLoaderData } from 'react-router';
import { FaDownload, FaSearch, FaStar } from "react-icons/fa";

const AllApps = () => {
    const data = useLoaderData()
    console.log(data);

    return (
        <div className="flex flex-col items-center justify-center gap-3 mt-10">
            <h3 className="text-4xl font-bold">Our All Applications</h3>
            <p className="text-slate-500">Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className="flex justify-between w-10/12">
                <span className="font-bold">({data.length}) Apps Found</span>
                <div className='relative'>
                    <FaSearch className='text-gray-500 absolute top-2 left-2' />
                    <input className='border border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 h-8 rounded-2xl pl-8' type="text" name="" id="" placeholder='search Apps' />
                </div>
            </div>
            <div className="cards grid grid-cols-1 lg:grid-cols-4 gap-2 w-10/12">
                {data.map((item, i) => (
                    <div key={i} className="card lg:w-72 p-3 shadow-md flex flex-col justify-center items-center gap-3">
                        <img className="rounded-lg size-50 object-cover" src={'images/' + item.image} alt="" />
                        <h5 className="font-semibold">{item.title}</h5>
                        <div className="flex justify-between w-9/12">
                            <p className="flex gap-2 items-center text-green-700"><FaDownload /> {item.downloads / 1000000}M</p>
                            <p className="flex gap-2 items-center text-yellow-600"><FaStar /> {item.ratingAvg}</p>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default AllApps;