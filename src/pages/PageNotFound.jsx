import PageError from '../assets/error-404.png'
import { useNavigate } from 'react-router';

const PageNotFound = () => {
    const navigate = useNavigate()
    // console.log('ll',location);
    const handleGoBack = () => {
        navigate(-1)
    }
    return (
        <div className='py-10 flex flex-col items-center justify-center gap-5'>
            <img src={PageError} alt="" />
            <h3 className="font-bold text-3xl">Oops! Page not found!</h3>
            <p className="text-slate-600">The page you are looking for is not available.</p>
            <button onClick={handleGoBack} className='btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white mt-3'>Go Back!</button>
        </div>
    );
};

export default PageNotFound;
