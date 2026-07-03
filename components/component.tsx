import Image from "next/image"
import ferrinside from '../assets/ferinside.jpg'
import mercedes from '../assets/mercedes.png'
import engine from '../assets/engine.jpg'
import logo from '../assets/try.jpg';

export default function Deals() {
    return (
        <div className=" component w-full max-w-[1200px] mx-auto p-4 flex flex-col gap-10 font-sans">

            <div className="relative w-full h-[380px] rounded-[30px] overflow-hidden bg-black flex items-center px-12 md:px-20">
                <Image
                    src={ferrinside}
                    alt="Ferrari Interior"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 object-right md:object-center"
                />

                <div className="relative z-10 max-w-[500px] flex flex-col gap-4">
                    <h2 className="text-[#2d294a] text-3xl md:text-4xl font-extrabold leading-tight">
                        Stay home & get your daily needs from our shop
                    </h2>
                    <p className="text-gray-500 text-sm">
                        Start You'r Daily Shopping with <span className="text-[#48436c] font-medium">Nest Mart</span>
                    </p>

                    <div className="flex items-center bg-white rounded-full p-1.5 shadow-md mt-4 w-full max-w-[400px]">
                        <div className="flex items-center pl-4 gap-2 text-gray-400 w-full">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                            </svg>
                            <input
                                type="email"
                                placeholder="Your emaill address"
                                className="w-full bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400"
                            />
                        </div>
                        <button className="bg-[#48436c] hover:bg-[#383456] text-white px-7 py-3 rounded-full text-sm font-semibold transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div className="relative h-[250px] rounded-[20px] overflow-hidden group">
                    <Image
                        src={mercedes}
                        alt="Mercedes AMG"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-1/2 left-12 -translate-y-1/2 w-16 h-16 bg-[#48436c]/90 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-[#383456] transition-colors">
                    </div>
                </div>

                <div className="h-[250px] rounded-[20px] overflow-hidden group">
                    <Image
                        src={engine}
                        alt="Car Engine"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                <div className="relative h-[250px] rounded-[20px] overflow-hidden group">

                    <Image
                        src={logo}
                        alt="Classic Porsche"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-1/2 right-12 -translate-y-1/2 w-16 h-16 bg-[#48436c]/90 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-[#383456] transition-colors">
                    </div>
                </div>
            </div>
        </div>
    )
}

