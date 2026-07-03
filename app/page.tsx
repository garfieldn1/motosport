import './globals.css'
import React from "react";
import Image from "next/image";
import ferrari from '../assets/ferrari.jpg';
import anydata from "../components/Anydata"
import mercedes from '../assets/Rectangle 2 copy.png';
import nissan from '../assets/Rectangle 2 copy.png';
import gallery from '../assets/Gallery.png';
import mazda from '../assets/Mazda_logo.png';
import hyundai from '../assets/Hyundai_Motor_Company_logo.png';
import gmc from '../assets/GMC-Logo_2.png';
import sportcar from '../assets/Rectangle 2 copy 2.png';
import engine from '../assets/Engine_Alliance_logo.png';
import ford from '../assets/Ford_logo.png';
import mg from '../assets/MG_Motor_2021_logo.png';

export default function HomePage() {
	return (
		<main>
			<div className="w-full">
				<div>
					<h1 className="title">Drive Your Dream Car Today</h1>
					<p className="fertitle">Explore our wide range of cars that suit your style, budget, and needs. Your perfect ride is just a click away.</p>
					<Image src={ferrari} alt="Hero" className="ferrari" />
					<p className="longtext">Welcome to Motosport, where your journey to finding the perfect car begins. Whether you’re in the market for a sleek, fuel-efficient sedan, a rugged, off-road-ready SUV, or a high-performance sports car, we have an extensive selection that suits every need and style. Our team is dedicated to helping you find a car that fits your lifestyle, offering expert advice, detailed vehicle information, and a seamless shopping experience. At Motosport, we pride ourselves on delivering high-quality vehicles that exceed your expectations.</p>
					<p className="longtext">Our commitment to customer satisfaction goes beyond just offering great cars. We offer a transparent and hassle-free buying process, from financing options to post-purchase support. With competitive prices and top-notch customer service, we’re here to make your car-buying experience as smooth and enjoyable as possible. Browse our inventory today and take the first step toward owning your dream car with Motosport.</p>
				</div>
			</div>
			<div> 
				{anydata.map((item) => {
					return (
						<div className="mapdiv" key={item.id}>
							<span>
								<Image className='mapimg' src={item.img} alt="any" />
							</span>
							<span>
								<h2 className='maptitle'>{item.title}</h2>
								<span>
									<p className='maptexts'>{item.text}</p>
									<p className='maptexts'>{item.text2}</p>
								</span>
							</span>
						</div>
					)
				})}

				<div className='carrds'>
					<div className="main-card small">
						<div className="image-container">
							<Image src={mercedes} alt="Mashina" className="card-image" />

							<div className="badge track-ready">Track Ready</div>
							<div className="badge premium-quality">Premium Quality</div>
						</div>

						<div className="content-section">
							<h1>Race-Ready Cars</h1>
							<p>Unleash the power of our high-performance cars, built for the track and engineered to deliver exceptional speed and precision. From cutting-edge race cars to modified street machines, each vehicle in our collection is designed for maximum performance. </p>
						</div>
					</div>

					<div className="main-card">
						<div className="image-container">
							<Image src={nissan} alt="Mashina" className="card-image" />
						</div>

						<div className="content-section">
							<h1>Parts & Accessories</h1>
							<p>Enhance your car's performance with our premium motorsport parts and accessories. We offer a wide range of components, from suspension systems and exhausts to advanced ECU tuners and tire kits.</p>
						</div>
					</div>

					<div className="main-card small">
						<div className="image-container">
							<Image src={sportcar} alt="Mashina" className="card-image" />

							<div className="badge track-ready">Track Ready</div>
							<div className="badge premium-quality">Premium Quality</div>
						</div>

						<div className="content-section">
							<h1>Custom Modifications</h1>
							<p>Take your car to the next level with our expert custom modifications. Whether you're looking to boost horsepower, improve aerodynamics, or add a personal touch to your vehicle, our skilled team is here to help. </p>
						</div>
					</div>
				</div>
			</div>

			<h1 className='anyany'>Motorsport in Action</h1>
			<p className='anyp'>"Explore our stunning gallery of high-performance cars, custom builds, and thrilling motorsport events.</p>
			<div className='gallery'>
				<Image src={gallery} alt="Gallery" className='gallery' />
				<h1 className='anyh1'>Trusted Partners in Performance</h1>
				<p className='anypp'>We collaborate with leading brands and manufacturers to bring you the best in motorsports.</p>
				<span className='logos'>
					<Image src={mazda} alt="Gallery" className='galleryimg' />
					<Image src={hyundai} alt="Gallery" className='galleryimg' />
					<Image src={engine} alt="Gallery" className='galleryimg' />
				</span>
				<span className='logos'>
					<Image src={gmc} alt="Gallery" className='galleryimg' />
					<Image src={mg} alt="Gallery" className='galleryimg' />
					<Image src={ford} alt="Gallery" className='galleryimg' />
				</span>
			</div>
		</main>
	);
}