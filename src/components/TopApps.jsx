import { FaDownload, FaStar } from "react-icons/fa";
import { Link, useLoaderData, useNavigate } from "react-router";

const TopApps = () => {
    const data = useLoaderData()
    const dataSliced = data.slice(0, 8)
    const navigate = useNavigate()
    // console.log(dataSliced);
    const handleOnClick = id => {
        navigate('/app-detail/' + id)
    }

    return (
        <div className="flex flex-col items-center justify-center gap-3 mt-10">
            <h3 className="text-4xl font-bold">Trending Apps</h3>
            <p className="text-slate-500 px-5">Explore All Trending Apps on the Market developed by us</p>
            <div className="cards grid grid-cols-1 lg:grid-cols-4 gap-5 w-10/12">
                {dataSliced.map((item, i) => (
                    <div
                        onClick={() => handleOnClick(item.id)}
                        key={i} 
                        className="card lg:w-72 p-3 bg-white shadow-md flex flex-col justify-center items-center gap-3 
                        hover:shadow-xl hover:scale-103 transition-all duration-300"
                    >
                        <img className="rounded-lg size-50 object-cover" src={'images/' + item.image} alt="" />
                        <h5 className="font-semibold">{item.title}</h5>
                        <div className="flex justify-between w-5/12 lg:w-9/12">
                            <p className="flex gap-2 items-center text-green-700"><FaDownload /> {item.downloads / 1000000}M</p>
                            <p className="flex gap-2 items-center text-yellow-600"><FaStar /> {item.ratingAvg}</p>
                        </div>
                    </div>
                ))}

            </div>
            <Link to='/all-apps' className="btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white mt-3">Show All</Link>
        </div>
    );
};

export default TopApps;