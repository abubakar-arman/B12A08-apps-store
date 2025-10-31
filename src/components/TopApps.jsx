import { FaDownload, FaStar } from "react-icons/fa";

const TopApps = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-3 mt-10">
            <h3 className="text-4xl font-bold">Trending Apps</h3>
            <p className="text-slate-500">Explore All Trending Apps on the Market developed by us</p>
            <div className="cards grid grid-cols-1 lg:grid-cols-4 gap-2 lg:w-10/12 ">
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
                <div className="card lg:w-72 p-3 shadow-md flex flex-col gap-3">
                    <img className="rounded-lg h-50" src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <h5 className="font-semibold">Forest: Focus For Productivity</h5>
                    <div className="flex justify-between">
                        <p className="flex gap-2 items-center text-green-700"><FaDownload /> 9M</p>
                        <p className="flex gap-2 items-center text-yellow-600"><FaStar /> 5</p>
                    </div>
                </div>
            </div>
            <button className="btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white mt-3">Show All</button>
        </div>
    );
};

export default TopApps;