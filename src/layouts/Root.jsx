import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet, ScrollRestoration } from 'react-router';
import Footer from '../components/Footer';
import { Bounce, ToastContainer } from 'react-toastify';

const Root = () => {
    return (
        <div className='bg-indigo-100/50 flex flex-col min-h-screen'>
            <Navbar />
            <main className="grow">
                <Outlet />
            </main>
            <Footer />
            <ToastContainer
                position="bottom-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Bounce}
            />
            <ScrollRestoration />
        </div>
    );
};

export default Root;