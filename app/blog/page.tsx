import React from "react";
import Image from "next/image";
import ferrinside from '../../assets/ferinside.jpg'
import mercedes from '../../assets/mercedes.png'
import ferrari from '../../assets/ferrari.jpg'
import nissan from '../../assets/Rectangle 6.png'
import tyr from '../../assets/try.jpg'
import vintagecar from '../../assets/vintagecar.jpg'
import wheel from '../../assets/wheel.jpg'
import sight from '../../assets/sight.jpg'
import Component2 from "@/components/component2";

const blogs = [
	{ id: 1, title: "Blog Title", subtitle: "subtitle subtitle", image: ferrari },
	{ id: 2, title: "Blog Title", subtitle: "subtitle subtitle", image: mercedes },
	{ id: 3, title: "Blog Title", subtitle: "subtitle subtitle", image: ferrinside },
	{ id: 4, title: "Blog Title", subtitle: "subtitle subtitle", image: nissan },
	{ id: 5, title: "Blog Title", subtitle: "subtitle subtitle", image: tyr },
	{ id: 6, title: "Blog Title", subtitle: "subtitle subtitle", image: vintagecar },
	{ id: 7, title: "Blog Title", subtitle: "subtitle subtitle", image: wheel },
	{ id: 8, title: "Blog Title", subtitle: "subtitle subtitle", image: sight },
];

export default function BlogGrid() {
	return (
		<div>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 p-6 w-full max-w-[1000px] mx-auto font-sans">
				{blogs.map((blog) => (
					<div key={blog.id} className="flex flex-col items-center w-full">

						<div className="w-full h-[240px] rounded-[25px] overflow-hidden shadow-sm mb-4">
							<Image
								src={blog.image}
								alt={blog.title}
								className=" blog-images w-full h-full object-cover"
							/>
						</div>

						<h3 className="text-[#1a1c33] text-4xl font-black tracking-wide mb-1 text-center">
							{blog.title}
						</h3>

						<div className="flex items-center justify-center gap-3 w-full">

							<div className="flex items-center -space-x-1.5 rotate-180">
								<svg className="w-5 h-5 fill-[#4c507c]" viewBox="0 0 24 24">
									<path d="M1 21h22L12 2z" />
								</svg>
								<svg className="w-7 h-7 fill-[#7c5b56]" viewBox="0 0 24 24">
									<path d="M1 21h22L12 2z" />
								</svg>
							</div>

							<span className="text-[#a3386f] text-base font-extrabold italic tracking-wide pb-1">
								{blog.subtitle}
							</span>

							<div className="flex items-center -space-x-1.5">
								<svg className="w-7 h-7 fill-[#7c5b56]" viewBox="0 0 24 24">
									<path d="M1 21h22L12 2z" />
								</svg>
								<svg className="w-5 h-5 fill-[#4c507c]" viewBox="0 0 24 24">
									<path d="M1 21h22L12 2z" />
								</svg>
							</div>

						</div>

					</div>
				))}
			</div>

			<Component2 />
		</div>
	);
}