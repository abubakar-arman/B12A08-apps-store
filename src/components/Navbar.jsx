import { FaGithub } from "react-icons/fa";
import logo from "../assets/logo.png"
import { NavLink } from "react-router";

const Navbar = () => {
    const navLinks = [
        { title: 'Home', path: '/' },
        { title: 'Apps', path: '/all-apps' },
        { title: 'Installation', path: '/installed-apps' }
    ]
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLinks.map((link, i) => <li key={i}><NavLink to={link.path}>{link.title}</NavLink></li>)}
                    </ul>
                </div>
                <NavLink to='/' className="btn btn-ghost text-xl">
                    <img src={logo} className="size-10" alt="" />
                    <span className="text-purple-700/80">APPS.STORE</span>
                </NavLink>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-semibold">
                    {navLinks.map((link, i) => <li key={i}><NavLink to={link.path}>{link.title}</NavLink></li>)}
                </ul>
            </div>
            <div className="navbar-end text-white">
                <a className="btn bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white"><FaGithub /> Contribute</a>
            </div>
        </div>
    );
};

export default Navbar;