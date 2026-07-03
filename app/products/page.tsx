import React from "react";
import image1 from '../../assets/Rectangle 2 copy 2.png'
import image2 from '../../assets/Rectangle 2 copy.png'
import image3 from '../../assets/vintagecar.jpg'
import Image from "next/image";
import Deals from "@/components/Deals";
import Component from "@/components/component";


export default function ProductsPage() {
	const products = [
		{ id: 1, img: image1 },
		{ id: 2, img: image2 },
		{ id: 3, img: image3 },
		{ id: 4, img: image1 },
		{ id: 5, img: image2 },
		{ id: 6, img: image3 },
		{ id: 7, img: image1 },
		{ id: 8, img: image2 },
		{ id: 9, img: image3 },
	]
	return (
		<main className="container mx-auto py-8 px-4">
			<h1 className="proh1">High-Performance Products</h1>
			<p className="prop">Browse our wide selection of motorsport cars, parts, and accessories designed to push your performance to the next level. Explore top-quality gear to enhance your racing experience.	</p>

			<div className="carcards">
				{products.map((product) => (
					<div key={product.id} className="max-w-[450px] w-full bg-[#d1d5db] p-5 rounded-[40px] shadow-lg font-sans">

						<div className="relative w-full h-[280px] rounded-[30px] overflow-hidden shadow-md">
							<Image
								src={product.img}
								alt="Product Car"
								width={450}
								height={280}
								className="w-full h-full object-cover"
							/>

							<div className="absolute top-8 right-0 bg-[#48436c] text-white px-6 py-2 rounded-l-full text-sm font-semibold tracking-wide">
								Best Seller
							</div>

							<div className="absolute bottom-8 left-0 bg-[#a13b6d] text-white px-6 py-2 rounded-r-full text-sm font-semibold tracking-wide">
								Top Performance
							</div>
						</div>

						<div className="bg-[#ffb076] rounded-[30px] p-6 mt-[-30px] relative z-10 mx-3 flex flex-col gap-4 italic font-black text-white text-2xl tracking-wide">

							<div className="text-center text-3xl drop-shadow-sm">
								Product
							</div>

							<div className="flex justify-between items-center px-2">
								<span>Price</span>
								<span className="text-3xl">100$</span>
							</div>

							<div className="flex justify-between items-center px-2">
								<span>Color</span>
								<div className="flex gap-1.5">
									<span className="w-6 h-6 rounded-full bg-[#1a1c33] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#4c507c] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#5c2445] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#a3386f] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#528265] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#7c5b56] shadow-inner"></span>
									<span className="w-6 h-6 rounded-full bg-[#f7ff3d] shadow-inner"></span>
								</div>
							</div>
						</div>

						<div className="mt-4 px-8">
							<button className="w-full bg-[#48436c] text-white py-3.5 rounded-full text-2xl font-black italic tracking-wide transition-colors hover:bg-[#383456] shadow-md">
								Details
							</button>
						</div>

					</div>
				))}
			</div>

			<Deals />

			<Component />

		</main>
	);
}