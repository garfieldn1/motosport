import ferres from '../assets/ferraies.jpg'
import wheel from '../assets/wheel.jpg'
import mercedes from '../assets/mercedes.png'
import vintagecar from '../assets/vintagecar.jpg'
import Image from 'next/image'

export default function ProductGrid() {
    const products = [
        {
            id: 1,
            title: "Mazda Rx7 Veilslide",
            image: ferres,
            rating: "4.0",
            author: "By Motosport",
            price: "$8032.85",
            oldPrice: "12000$"
        },
        {
            id: 2,
            title: "Chevrolet Camaro SS",
            image: wheel,
            rating: "4.0",
            author: "By Motosport",
            price: "$3200.85",
            oldPrice: "40000$"
        },
        {
            id: 3,
            title: "Dodge Challenger",
            image: mercedes,
            rating: "3.0",
            author: "By Motosport",
            price: "82000$",
            oldPrice: "110000$"
        },
        {
            id: 4,
            title: "Simply Lemonade with Raspberry Juice",
            image: vintagecar,
            rating: "3.0",
            author: "By Motosport",
            price: "42000$",
            oldPrice: "52000$"
        }
    ];
    return (
        <div className='deals'>
            <h1>Deals Of The Day</h1>
            <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4 w-full max-w-[1400px]">
                {products.map((product) => (
                    <div key={product.id} className="flex flex-col bg-white rounded-[20px] p-4 font-sans shadow-sm">

                        <div className="w-full h-[200px] rounded-[15px] overflow-hidden mb-4">
                            <Image
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <h3 className="text-[#1e293b] font-bold text-lg leading-tight min-h-[56px] mb-2">
                            {product.title}
                        </h3>

                        <div className="flex items-center gap-1 mb-1 text-sm text-[#94a3b8]">
                            <span className="text-[#fbbf24] text-lg">★</span>
                            <span>({product.rating})</span>
                        </div>

                        <p className="text-xs text-[#cbd5e1] mb-6 font-medium">
                            {product.author}
                        </p>

                        <div className="mt-auto flex justify-between items-center">
                            <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-[#3b375a] font-black text-xl">
                                    {product.price}
                                </span>
                                <span className="text-[#cbd5e1] line-through text-sm font-semibold">
                                    {product.oldPrice}
                                </span>
                            </div>

                            <button className="flex items-center gap-2 bg-[#48436c] hover:bg-[#383456] text-white px-4 py-2.5 rounded-[10px] text-sm font-semibold transition-colors">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                </svg>
                                <span>Add</span>
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>

    );
}