import React from "react";
import image1 from '../../assets/Rectangle 2 copy.png'
import Image from "next/image";
import Deals from '../../components/Deals';
import Component from "@/components/component";

export default function AboutPage() {
	return (
		<main className="container mx-auto py-8 px-4">

			<div className="w-full max-w-[1000px] mx-auto p-6 font-sans text-center md:text-left">

				<div className="text-center max-w-[750px] mx-auto mb-10">
					<h2 className="text-4xl md:text-5xl font-black italic text-black mb-4 tracking-wide">
						Product Specifications
					</h2>
					<p className="text-black font-bold text-sm md:text-base leading-relaxed">
						Discover every detail of our high-performance cars and parts. Get in-depth
						information on features, materials, and performance to make an informed
						decision for your motorsport needs.
					</p>
				</div>

				<div className="flex flex-col md:flex-row items-stretch bg-white rounded-[30px] overflow-hidden gap-6 md:gap-10">

					<div className="w-full md:w-1/2 h-[350px] md:h-auto min-h-[320px] rounded-[30px] overflow-hidden">
						<Image
							src={image1}
							alt="Mazda Rx7"
							className="mazda"
						/>
					</div>

					<div className="w-full md:w-1/2 flex flex-col justify-between py-4 px-2">

						<div>
							<h1 className="text-[#2d294a] text-5xl md:text-6xl font-black tracking-wide mb-1">
								Mazda Rx7
							</h1>
							<p className="text-[#2d294a] text-xl font-extrabold italic tracking-wide mb-6">
								Veilslide
							</p>
						</div>

						<div className="flex justify-between items-center text-[#2d294a] text-2xl font-black italic tracking-wide mb-4">
							<span>Price</span>
							<span className="text-3xl not-italic font-black">18211$</span>
						</div>

						<div className="flex justify-between items-center text-[#2d294a] text-2xl font-black italic tracking-wide mb-6">
							<span>Color</span>
							<div className="flex gap-1.5 not-italic">
								<span className="w-5 h-5 rounded-full bg-[#1a1c33]"></span>
								<span className="w-5 h-5 rounded-full bg-[#4c507c]"></span>
								<span className="w-5 h-5 rounded-full bg-[#5c2445]"></span>
								<span className="w-5 h-5 rounded-full bg-[#a3386f]"></span>
								<span className="w-5 h-5 rounded-full bg-[#528265]"></span>
								<span className="w-5 h-5 rounded-full bg-[#7c5b56]"></span>
								<span className="w-5 h-5 rounded-full bg-[#f7ff3d]"></span>
							</div>
						</div>

						<p className="text-gray-600 text-xs md:text-[13px] leading-relaxed font-medium text-justify">
							The Mazda Rx7 is engineered for speed, precision, and performance, making it the perfect choice for any motorsport enthusiast. With its powerful engine, advanced suspension system, and aerodynamic design, this car delivers unmatched handling and acceleration on the track. The sleek exterior and race-inspired features not only enhance its performance but also make it a head-turner.
						</p>

					</div>
				</div>
			</div>

			<Deals />

			<Component />
		</main>
	);
}
