import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet, ScrollRestoration } from 'react-router';
import Footer from '../components/Footer';

const Root = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />

            <ScrollRestoration />
        </div>
    );
};

export default Root;