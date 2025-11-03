import iconPlayStore from "../assets/playstore.png"
import iconAppStore from "../assets/app-store.png"
import hero from "../assets/hero.png"

const Hero = () => {
    return (
        <div className="flex flex-col gap-10 items-center text-center mt-10">
            <h2 className="text-shadow-indigo-950 text-5xl font-extrabold">We Build<br></br>
            <span className="text-transparent bg-clip-text bg-linear-to-br from-[#632EE3] to-[#9F62F2]">Productive</span> Apps</h2>
            <p className="text-slate-500 px-5">At APP.STORE, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br></br> 
                Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className="space-x-5">
                <button className="btn"><img src={iconPlayStore} alt="" />Google Play</button>
                <button className="btn"><img src={iconAppStore} alt="" />App Store</button>
            </div>
            <img src={hero} className="w-2xl" alt="" />
        </div>
    );
};

export default Hero;