import React, { useEffect, useState } from 'react';
import { FaDownload, FaStar, FaTrash } from 'react-icons/fa';
import { useLoaderData } from 'react-router';
import { toast } from 'react-toastify';

const InstalledApps = () => {
    const data = useLoaderData()
    const [apps, setApps] = useState([])
    const [appsIds, setAppsIds] = useState(
        JSON.parse(localStorage.getItem('installedApps')) || []
    )

    useEffect(() => {
        // const appsId = JSON.parse(localStorage.getItem('installedApps')) || []
        const newApps = data.filter((app) => appsIds.includes(app.id))
        setApps(newApps)
    }, [data, appsIds])

    const handleSelect = (e) => {
        if(e.target.value === 'high-to-low'){
            const newApps = [...apps].sort((a, b) => b.downloads - a.downloads)
            console.log(newApps);
            setApps(newApps)
        } else if(e.target.value === 'low-to-high'){
            const newApps = [...apps].sort((a, b) => a.downloads - b.downloads)
            setApps(newApps)
        }
        
    }

    const handleUninstall = (id) => {
        const newAppsIds = appsIds.filter(x => x !== id)
        setAppsIds(newAppsIds)
        localStorage.setItem('installedApps', JSON.stringify(newAppsIds))
        toast('App removed successfully!')
    }

    return (
        <div className="flex flex-col items-center justify-center gap-3 mt-10">
            <h3 className="text-4xl font-bold">Your Installed Apps</h3>
            <p className="text-slate-500 px-5">Explore All Trending Apps on the Market developed by us</p>
            <div className="flex justify-between w-10/12">
                <span className="font-bold">({apps.length}) Apps Found</span>
                <div className='relative'>
                    <select
                        name="sort-by-downloads"
                        id=""
                        className='block w-full py-2 px-3 border border-gray-300 bg-white
                        rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 
                        sm:text-sm transition duration-150'
                        onChange={handleSelect}
                    >
                        <option value="" disabled selected>Sort by Downloads</option>
                        <option value="high-to-low">High to Low</option>
                        <option value="low-to-high">Low to High</option>
                    </select>
                </div>
            </div>

            {apps.length ?
                <div className="cards flex flex-col gap-3 w-10/12">
                    {apps.map((item, i) => (
                        <div
                            key={i}
                            className="card bg-white p-3 shadow-md flex flex-row gap-3 justify-between items-center
                                hover:shadow-xl hover:scale-101 transition-all duration-300"
                        >
                            <div className='flex gap-8'>
                                <img className="rounded-lg size-20 object-cover" src={'images/' + item.image} alt="" />
                                <div className="space-y-4">
                                    <h5 className="font-semibold">{item.title}</h5>
                                    <div className="flex justify-between gap-5 w-9/12">
                                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> {item.downloads / 1000000}M</p>
                                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> {item.ratingAvg}</p>
                                    </div>
                                </div>
                            </div>
                            <button className='btn bg-green-700 text-white lg:w-40' onClick={() => handleUninstall(item.id)}><FaTrash /></button>
                        </div>
                    ))}
                </div>
                :
                <h3 className='font-bold text-2xl mt-10'>No App Found</h3>
            }
        </div>
    );
};

export default InstalledApps;