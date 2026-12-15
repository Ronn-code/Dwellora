
import { Building2, Bell,Search, UserCircle2, Menu, X } from "lucide-react";
import { useState } from "react";




function Properties(){

    const [menuOpen, setMenuOpen] = useState(false);

    const [houseSize, sethouseSize] = useState('')
    const [area, setArea] = useState('')

    return(
        <div className="bg-slate-100 h-screen">

            {/* Desktop View */}

            <div className="flex pt-6 gap-4 md:justify-between">
                <div className="flex gap-2 pl-4">
                    <Building2 size={24} className='text-blue-200'/>
                    <h1 className="text-xl font-bold text-blue-400">Dwell<span className='text-slate-700'>Ora</span></h1>
                </div>
                <navbar className="hidden md:flex gap-4">
                    <a href="#" className="hover:text-blue-300" >Home</a>
                    <a href="#" className="hover:text-blue-300">Properties</a>
                    <a href="#" className="hover:text-blue-300" >Contact us</a>
                </navbar>
                <div className="hidden md:flex gap-2 pr-2">
                    <div className='bg-blue-100 rounded-full p-2 flex items-center justify-center'>
                        <Bell size={16} className='text-blue-400'></Bell>
                    </div>
                    <div className='bg-gray-300 rounded-full p-2 flex items-center justify-center'>
                        <UserCircle2 size={16} className="text-gray-700"></UserCircle2>
                    </div>
                </div>

                {/*} Mobile View */}

                <button 
                className="md:hidden text-slate-700"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu">
                    
                {menuOpen ? <X size={20} className="" /> : <Menu size={26} />}
                </button>

                 {/* Mobile Navigation */}
            {menuOpen && (
                <nav className="md:hidden flex flex-col gap-5 px-5 py-4 mt-1 bg-white shadow-sm">
                    <a href="#" className="hover:text-blue-300" onClick={() => setMenuOpen(false)}>Home</a>
                    <a href="#" className="hover:text-blue-300" onClick={() => setMenuOpen(false)}>Properties</a>
                    <a href="#" className="hover:text-blue-300" onClick={() => setMenuOpen(false)}>Contact us</a>

                    <div className="flex gap-4 items-center pt-3 border-t">
                        <Bell size={20} className="text-blue-400" />
                        <UserCircle2 size={20} className="text-gray-700" />
                    </div>
                </nav>
            )}    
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
                            <label className='block text-sm font-medium mb-2'>Preferred Area </label>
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
                                onClick={() => {console.log({houseSize,area})}}
                                className='
                                    w-full md:w-auto
                                    bg-blue-400
                                    hover:bg-blue-600
                                    text-white
                                    px-6 py-2
                                    rounded-lg
                                    font-medium
                                    transition'>
                                <span className='flex items-center justify-center gap-2'>
                                    <Search size={18}/> Search
                                </span>
                            </button>
                        </div>
                </div>
            </section>
        </div>
    )
}
export default Properties;