const States = () => {
    return (
        <div className="bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white flex flex-col items-center justify-center py-16">
            <h3 className="text-4xl text-center font-bold w-9/12">Trusted by Millions, Built for You</h3>
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-40 mt-5">
                <div className="flex flex-col items-center gap-5">
                    <p className="font-light">Total Downloads</p>
                    <h2 className="text-5xl font-extrabold">29.6M</h2>
                    <p className="font-light">21% more than last month</p>
                </div>
                <div className="flex flex-col items-center gap-5">
                    <p className="font-light">Total Reviews</p>
                    <h2 className="text-5xl font-extrabold">906K</h2>
                    <p className="font-light">46% more than last month</p>
                </div>
                <div className="flex flex-col items-center gap-5">
                    <p className="font-light">Active Apps</p>
                    <h2 className="text-5xl font-extrabold">132+</h2>
                    <p className="font-light">31 more will Launch</p>
                </div>
            </div>
        </div>
    );
};

export default States;