import { Search, LayoutDashboard, Clock, House, CalendarCheck, MapPin, LogOut, Heart, User, Headset, Settings, UserRound, Building2, Bell, Eye} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import bd2 from "../images/bd2.jpg"
import bd1 from "../images/bd1.jpg"
import bd3 from "../images/bd3.jpg"

import Footer from '../components/Footer'



function Home(){

    const [houseSize, sethouseSize] = useState('')
    const [area, setArea] = useState('')
    return(
        <div className="flex min-h-screen">
            <aside className="fixed hidden md:flex flex-col
                            top-0
                            left-0
                            h-screen
                            w-64
                            overflow-hidden
                          bg-slate-700">
                <div className="flex gap-4 pl-4 mt-6 mb-6 ">
                    <Building2 size={24} className='text-blue-200'/>
                    <h1 className="text-xl font-bold text-blue-300">Dwell<span className='text-white'>Ora</span></h1>
                </div>
                <div>
                    <div className='text-blue-300 font-medium text-[12px] pb-2 px-4 pt-8 '>
                        <h2>MENU</h2>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <LayoutDashboard size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>Dashboard</span>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <Building2 size={20} color='white' strokeWidth={1}/>
                        <Link to='/properties'>
                        <span className='text-white text-[15px]'>Properties</span>
                        </Link>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <Heart size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>Favorites</span>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <Clock size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>Recently viewed</span>
                    </div>
                    <div className='text-blue-300 font-medium text-[12px] pb-2 px-4 pt-18'>
                        <h2>ACCOUNT</h2>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <UserRound size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>My Profile</span>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <Settings size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>Settings</span>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <Headset size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>Help & support</span>
                    </div>
                    <div className='flex items-center gap-4 py-4 px-4 hover:bg-slate-500 cursor-pointer h-12 rounded'>
                        <LogOut size={20} color='white' strokeWidth={1}/>
                        <span className='text-white text-[15px]'>LogOut</span>
                    </div>
                </div>
            </aside>
            <main className='bg-slate-100 w-full md:ml-64 md:w-[calc(100%-16rem)] flex-1 min-w-0'>
                <div className='flex items-center justify-end
                 gap-3 px-4 sm:px-6 lg:px-10 py-2'>
                    <div>
                        <div className='bg-blue-100 rounded-full p-2 flex items-center justify-center'>
                            <Bell size={16} className='text-blue-400'></Bell>
                        </div>
                    </div>
                    <div className='flex gap-2'>
                        <div className='bg-gray-300 rounded-full p-2 flex items-center justify-center'>
                            <UserRound size={16} className='text-gray-700'></UserRound>
                        </div>
                        <span className='text-sm pt-2'>Darker</span>
                    </div>
                </div>
                <div className='px-4 sm:px-6 lg:px-10 pt-12 lg:pt-8'>
                    <h1 className='text-blue-300 text-base
                    md:text-xl font-semibold pb-2'>Welcome Back, Darker !</h1>
                    <h3 className='text-sm sm:text-base 
                    lg:text-lg text-slate-700'>Find your perfect home, easily and securely </h3>
                </div>
                <section className='px-4 sm:px-6 lg:px-10 mt-10'>
                    <div className='
                            flex flex-col
                            md:flex-row
                            gap-4
                            bg-white
                            p-4
                            rounded-xl
                            shadow-sm'>
                        {/* House size */}
                        <div className='flex-1'>
                            <label className='block text-sm font-medium mb-2'>
                                House Size
                            </label>
                            <select
                                value={houseSize}
                                onChange={(e) => sethouseSize(e.target.value)}
                                className='w-full border border-slate-300 rounded-lg
                                           px-3 py-3 text-sm outline-none focus:border-blue-400'>

                                <option value="">Select house size</option>
                                <option value="bedsitter">Bedsitter</option>
                                <option value="1 bedroom">1 Bedroom</option> 
                                <option value="2 bedroom">2 Bedroom</option>
                                <option value="3 bedroom">3 Bedroom</option> 

                            </select>
                            
                        </div>
                        {/* Area Selector */}   
                        <div className='flex-1 '>
                            <label className='block text-sm font-medium mb-2'>Preferred Area 

                            </label>
                            <select
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                className='w-full
                                            border border-slate-300
                                            rounded-lg
                                            px-3 py-3 
                                            text-sm
                                            outline-none
                                          focus:border-blue-400'>


                                <option value="" >Select preferred area</option> 
                                <option value="eastleigh" >EastLeigh</option>
                                <option value="miwani" >Miwani</option>
                                <option value="cameo" >Cameo</option>
                                <option value="katoloni" >Katoloni</option>           

                            </select>
                        </div>     
                        {/* Search button */}
                        <div className="flex items-end">
                            <button 
                                onClick={() => {
                                    console.log({
                                        houseSize,
                                        area
                                    })
                                }}
                                className='
                                      w-full md:w-auto
                                      bg-blue-400
                                      hover:bg-blue-600
                                      text-white
                                      px-6 py-2
                                      rounded-lg
                                      font-medium
                                      transition'

                            >
                                <span className='flex items-center justify-center gap-2'>
                                    <Search size={18}/> Search
                                </span>


                            </button>
                        </div>
                    </div>
                </section>
                <div className='flex flex-col md:ml-4 lg:ml-8 lg:flex-row gap-4'>
                    <section className=' bg-white
                                mt-12
                                px-6
                                py-2
                                ml-14 md:ml-0
                                w-md
                                lg:w-72
                                rounded-xl
                                shadow-sm'>
                        <div className='flex gap-74 lg:gap-40'>
                            <div className='bg-green-100 rounded-full p-3 flex items-center justify-center'>
                                <House size={20} color='green'></House>
                            </div>
                            <span className='text-gray-600 font-bold text-xl pt-4'>120</span>
                        </div>
                        <h2 className='pt-2 text-base'>Available house</h2>
                        
                    </section>
                    <section className=' bg-white
                                lg:mt-12
                                px-6
                                py-2
                                ml-14 md:ml-0
                                w-md
                                lg:w-72
                                rounded-xl
                                shadow-sm'>
                        <div className='flex gap-74 lg:gap-40'>
                            <div className='bg-red-100 rounded-full p-3 flex items-center justify-center'>
                                <Heart size={20} color='red'></Heart>
                            </div>
                            <span className='text-gray-600 font-bold text-xl pt-4'>15</span>
                        </div>
                        <h2 className='pt-2 text-base '>Saved properties</h2>
                    </section>
                    <section className=' bg-white
                                lg:mt-12
                                px-6
                                py-2
                                ml-14 md:ml-0
                                w-md
                                lg:w-72
                                rounded-xl
                                shadow-sm'>
                        <div className='flex gap-74 lg:gap-40'>
                            <div className='bg-blue-100 rounded-full p-3 flex items-center justify-center'>
                                <CalendarCheck size={20} color='blue'></CalendarCheck>
                            </div>
                            <span className='text-gray-600 font-bold text-xl pt-4'>2</span>
                        </div>
                        <h2 className='pt-2 text-base'>My Bookings</h2>
                    </section>
                </div>
                <div className='flex flex-col mt-8 lg:mt-12 ml-4 md:ml-8 lg:ml-12 lg:flex-row lg:gap-4'>
                    <div>
                        <h2 className='ml-16 md:ml-0 text-slate-700 font-semibold mb-4 text-base lg:text-lg'>Featured Properties</h2>
                        <section className='flex flex-col gap-4 mb-4 lg:mb-6  lg:flex-row lg:gap-4'>
                        <div className='bg-white
                                        rounded-lg
                                        overflow-hidden
                                        shadow-sm
                                        border border-slate-200
                                        max-w-sm ml-16 md:ml-0 '>
                            <div className='relative'>
                                <img src={bd2}
                                     alt='Modern 2 bedroom house'
                                     className='w-full h-48 object-cover
                                     '/>
                                <button className='absolute top-3 right-3
                                                   bg-white rounded-full p-2
                                                   shadow' >
                                        <Heart size={20} className='text-slate-700 hover:text-red-500'/>            
                                </button>    
                            </div>
                            <div className='p-4'>
                                <h3 className='font-semibold text-base'>Modern 2 Bedroom House</h3>
                                <div className='flex items-center gap-2
                                                text-slate-500 text-sm mt-2'>
                                    <MapPin size={16}/>
                                    <span>Eastleigh, Machakos</span>
                                </div>
                                <div className='mt-3'>
                                    <h2 className='text-blue-300 font-bold text-base md:text-lg cursor-pointer hover:underline'>Ksh 25,000</h2>
                                    <span className='text-slate-500 text-xs'>Per month</span>
                                </div>
                            </div>                
                        </div>

                        <div className='bg-white
                                        rounded-lg
                                        overflow-hidden
                                        shadow-sm
                                        border border-slate-200
                                        max-w-sm ml-16 md:ml-0'>
                            <div className='relative'>
                                <img src={bd1}
                                     alt='Modern 2 bedroom house'
                                     className='w-full h-48  object-cover
                                     '/>
                                <button className='absolute top-3 right-3
                                                   bg-white rounded-full p-2
                                                   shadow' >
                                        <Heart size={20} className='text-slate-700 hover:text-red-500'/>            
                                </button>    
                            </div>
                            <div className='p-4'>
                                <h3 className='font-semibold text-base'>Spacious On-compound House</h3>
                                <div className='flex items-center gap-2
                                                text-slate-500 text-sm mt-2'>
                                    <MapPin size={16}/>
                                    <span>Kameo, Machakos</span>
                                </div>
                                <div className='mt-3'>
                                    <h2 className='text-blue-300 font-bold text-base md:text-lg cursor-pointer hover:underline'>Ksh 35,000</h2>
                                    <span className='text-slate-500 text-xs'>Per month</span>

                                </div>
                            </div> 
                        </div>
                        <div className='bg-white
                                        rounded-lg
                                        overflow-hidden
                                        shadow-sm
                                        border border-slate-200
                                        max-w-sm ml-16 md:ml-0'>
                            <div className='relative'>
                                <img src={bd3}
                                     alt='Modern 2 bedroom house'
                                     className='w-full h-48 object-cover
                                     '/>
                                <button className='absolute top-3 right-3
                                                   bg-white rounded-full p-2
                                                   shadow' >
                                        <Heart size={20} className='text-slate-700 hover:text-red-500'/>            
                                </button>    
                            </div>
                            <div className='p-4'>
                                <h3 className='font-semibold text-base'>Elegant 3 Bedroom House</h3>
                                <div className='flex items-center gap-2
                                                text-slate-500 text-sm mt-2'>
                                    <MapPin size={16}/>
                                    <span>Miwani, Machakos</span>
                                </div>
                                <div className='mt-3'>
                                    <h2 className='text-blue-300 font-bold text-base md:text-lg cursor-pointer hover:underline'>Ksh 30,000</h2>
                                    <span className='text-slate-500 text-xs'>Per month</span>

                                </div>
                            </div> 
                        </div>
                        </section>
                    </div>
                    <div>
                        <h2 className='text-slate-700 ml-16 md:ml-0 mb-4 font-semibold text-base lg:text-lg'>Recent Activity</h2>
                        <div className='border border-slate-200 shadow-sm mb-4 max-w-sm ml-16 md:ml-0 lg:w-72  rounded-lg '>
                            <div className='pl-4 py-4'>
                                <div className='flex gap-4'>
                                    <Eye size={20} className='text-slate-500'></Eye>
                                    <h2 className=''>Viewed a property</h2>
                                </div>
                                <span className='text-slate-600 text-sm pl-9'>Modern 2 bedroom</span><br/>
                                <span className='text-slate-400 text-sm pl-9'>16 Mins Ago</span>
                            </div>
                            <div className='pl-4 py-4'>
                                <div className='flex gap-4'>
                                    <Heart size={20} className='text-slate-500'></Heart>
                                    <h2 className=''>Saved a property</h2>
                                </div>
                                <span className='text-slate-600 text-sm pl-9'>Modern 2 bedroom</span><br/>
                                <span className='text-slate-400 text-sm pl-9'>1 Day Ago</span>
                            </div>
                            <div className='pl-4 py-4'>
                                <div className='flex gap-4'>
                                    <CalendarCheck size={20} className='text-slate-500'></CalendarCheck>
                                    <h2 className=''>Booking requested</h2>
                                </div>
                                <span className='text-slate-600 text-sm pl-9'>Modern 2 bedroom</span><br/>
                                <span className='text-slate-400 text-sm pl-9'>2 Weeks Ago</span>
                            </div>
                            <div className='pl-4 py-4'>
                                <div className='flex gap-4'>
                                    <Heart size={20} className='text-slate-500'></Heart>
                                    <h2 className=''>Saved a property</h2>
                                </div>
                                <span className='text-slate-600 text-sm pl-9'>Modern 2 bedroom</span><br/>
                                <span className='text-slate-400 text-sm pl-9'>13 Days Ago</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer/>
            </main>
        </div>
    )
}
export default Home