import React, { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { FaDownload, FaSearch, FaStar } from "react-icons/fa";
import Spinner from '../components/Spinner';

const AllApps = () => {
    const data = useLoaderData()
    const [apps, setApps] = useState(data)
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    // console.log(data);
    const handleSearch = (e) => {
        const { value } = e.target
        setIsLoading(true)
        // console.log(e.target.name);
        setTimeout(() => {
            const newApps = data.filter(app => 
                app.title.toLowerCase().includes(value.toLowerCase())
            )
            // console.log(newApps);
            setApps(newApps)
            setIsLoading(false)
        }, 500)
    }
    const handleOnClick = id => {{
        navigate('/app-detail/'+id)
    }}

    return (
        <div className="flex flex-col items-center justify-center gap-3 mt-10">
            <h3 className="text-4xl font-bold">Our All Applications</h3>
            <p className="text-slate-500 px-5">Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className="flex flex-col-reverse gap-5 lg:flex-row items-center lg:justify-between w-10/12">
                <span className="font-bold">({apps.length}) Apps Found</span>
                <div className='relative'>
                    <FaSearch className='text-gray-500 absolute top-2 left-2' />
                    <input
                        className='border border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 h-8 rounded-2xl pl-8'
                        type="text"
                        name="search"
                        id=""
                        placeholder='search Apps'
                        onChange={handleSearch}
                    />
                </div>
            </div>

            { isLoading ? 
            <Spinner />
            :
            apps.length ?
                <div className="cards grid grid-cols-1 lg:grid-cols-4 gap-5 w-10/12">
                    {apps.map((item, i) => (
                        <div
                            key={i}
                            onClick={() => handleOnClick(item.id)}
                            className="card lg:w-72 p-3 shadow-md bg-white flex flex-col justify-center items-center gap-3
                            hover:shadow-xl hover:scale-103 transition-all duration-300"
                        >
                            <img className="rounded-lg size-50 object-cover" src={'images/' + item.image} alt="" />
                            <h5 className="font-semibold">{item.title}</h5>
                            <div className="flex justify-between w-9/12">
                                <p className="flex gap-2 items-center text-green-700"><FaDownload /> {item.downloads / 1000000}M</p>
                                <p className="flex gap-2 items-center text-yellow-600"><FaStar /> {item.ratingAvg}</p>
                            </div>
                        </div>
                    ))}
                </div>
                :
                <h3 className='font-bold text-2xl mt-10'>No App Found</h3>
            }
        </div>
    );
};

export default AllApps;