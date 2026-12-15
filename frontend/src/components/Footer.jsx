
import { LocateIcon, MapPin } from "lucide-react";
import { Link } from "react-router-dom";


function Footer(){
    return(
        <footer className="bg-slate-700 text-white px-8 py-10">
            <div>
                <h2 className="text-2xl font-bold">Dwellora</h2>
                <p className="text-slate-300 mt-3 text-sm md:text-base max-w-sm">
                    Find a place to call home. Discover houses that match your lifestyle and budget.
                </p>
            </div>
            <div className="grid grid-cols-2 gap-8 mt-8">
                {/*Explore*/}
                <div>
                    <h3 className="text-white font-semibold mb-4">Explore</h3>
                    <ul className="space-y-3 text-sm text-slate-300">
                        <li>
                            <a href="/properties" className="hover:text-blue-300 transition">Browse Properties</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-300 transition">Saved Properties</a>
                        </li>
                        <li>
                            <a href="#" className="hover:text-blue-300 transition">Recently Viewed</a>
                        </li>
                    </ul>
                </div>
                {/*Support*/}
                <div>
                    <h3 className="text-white font-semibold mb-4">Support</h3>
                    <ul className="space-y-3 text-sm text-slate-300">
                        <li>
                            <a href="/" className="hover:text-blue-300 transition">Help Desk</a>
                        </li>
                        <li>
                            <a href="/" className="hover:text-blue-300 transition">Contact Us</a>
                        </li>
                        <li>
                            <a href="/" className="hover:text-blue-300 transition">FAQs</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div>
                <Link to='/properties'>
                <button className="flex gap-2 bg-blue-300 rounded-lg py-2 px-6 my-4 hover:bg-blue-400 transition">
                    <MapPin size={18} className=""></MapPin>
                    <span className="">Let's find you a home</span>
                </button></Link>
            </div>
            <div className="border-t border-slate-500 mt-10 pt-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-100 text-sm">
                        © 2026 Dwellora. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-100">
                        <a href="#" className="hover:text-blue-300 transition">Privacy Policy</a>
                        <a href="#" className="hover:text-blue-300 transition">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default Footer;