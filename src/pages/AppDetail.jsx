import React, { useEffect, useState } from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import { MdRateReview } from 'react-icons/md';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const AppDetail = () => {
    const app = useLoaderData()

    const { id } = useParams()
    const [installedApps, setInstalledApps] = useState([])
    const [isInstalled, setIsInstalled] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        if (!app)
            navigate('/app-not-found', {replace: true})
    }, [app, navigate])

    useEffect(() => {
        let installedApps = JSON.parse(localStorage.getItem('installedApps'))
        if (!installedApps)
            installedApps = []
        setInstalledApps(installedApps)
    }, [])

    useEffect(() => {
        if (installedApps.includes(Number(id)))
            setIsInstalled(true)
    }, [installedApps, id])

    if(!app) return null
    const {
        image,
        title,
        companyName,
        description,
        size,
        reviews,
        ratingAvg,
        downloads,
        ratings
    } = app
    // console.log(app);

    const handleInstall = () => {
        installedApps.push(Number(id))
        localStorage.setItem('installedApps', JSON.stringify(installedApps))
        setInstalledApps((prev) => [...prev, Number(id)])

        toast('App Installed Successfully!')
    }

    return (
        <div className='max-w-10/12 mx-auto'>
            <div className="flex flex-col lg:flex-row items-center gap-8 mt-10 border-b border-slate-400 pb-5">
                <img src={'/images/' + image} alt="" className="size-80 " />
                <div className="w-full">
                    <div className="border-b border-slate-400 pb-5 text-center lg:text-left">
                        <h4 className="font-bold text-3xl">{title}</h4>
                        <p className="text-slate-600">Developed by <span className='text-purple-800 font-bold'>{companyName}</span></p>
                    </div>
                    <div className="flex gap-20 mt-5">
                        <div className='space-y-1'>
                            <FaDownload className='size-12 text-green-700' />
                            <p className="">Downloads</p>
                            <h3 className="font-extrabold text-3xl">{downloads / 1000000}M</h3>
                        </div>
                        <div className='space-y-1'>
                            <FaStar className='size-12 text-yellow-600' />
                            <p className="">Avg Ratings</p>
                            <h3 className="font-extrabold text-3xl">{ratingAvg}</h3>
                        </div>
                        <div className='space-y-1'>
                            <MdRateReview className='size-12 text-purple-800' />
                            <p className="">Total Reviews</p>
                            <h3 className="font-extrabold text-3xl">{reviews / 1000}K</h3>
                        </div>
                    </div>
                    <button
                        onClick={handleInstall}
                        disabled={isInstalled}
                        className="btn bg-green-700 text-white mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                    >{isInstalled ? 'Installed' : `Install Now (${size} MB)`}</button>
                </div>
            </div>
            <div className="mt-10 border-b border-slate-400 pb-5">
                <h4 className="font-bold text-xl mb-5">Ratings</h4>
                <BarChart
                    responsive data={ratings}
                    layout='vertical'
                    reverseStackOrder='true'
                    className='aspect-[1.618] w-full max-w-[1200px] max-h-[40vh]'
                >
                    <YAxis dataKey='name' type='category' reversed={true} />
                    <XAxis type='number' />
                    {/* <Bar dataKey='name' fill='#ff0000' /> */}
                    <Bar dataKey='count' fill='#d08700' />
                </BarChart>
            </div>
            <div className="mt-10  pb-5">
                <h4 className="font-bold text-xl mb-5">Description</h4>
                <p className="">{description}</p>
            </div>
        </div>
    );
};

export default AppDetail;