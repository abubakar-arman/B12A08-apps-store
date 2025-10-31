import { FaFacebookF, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import logo from '../assets/logo.png'

const Footer = () => {
    return (
        <div className='bg-cyan-950 text-white px-10 py-10 mt-10'>
            <div className="flex justify-between border-b-1 border-gray-600 pb-3">
                <div className="">
                    <a className="btn btn-ghost text-xl">
                        <img src={logo} className="size-10" alt="" />
                        <span className="text-white">APPS.STORE</span>
                    </a>
                </div>
                <div className="space-y-2 text-center">
                    <p className="">Socal Links</p>
                    <div className="text-cyan-950 flex gap-3">
                        <a href=""><span className='bg-white size-6 rounded-full inline-flex items-center justify-center'><FaXTwitter /></span></a>
                        <a href=""><span className='bg-white size-6 rounded-full inline-flex items-center justify-center'><FaLinkedinIn /></span></a>
                        <a href=""><span className='bg-white size-6 rounded-full inline-flex items-center justify-center'><FaFacebookF /></span></a>
                    </div>
                </div>
            </div>
            <p className="text-center pt-8">Copyright © 2025 - All right reserved</p>
        </div>
    );
};

export default Footer;