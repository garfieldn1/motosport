import React from "react";
import Component from '../../components/component'
import Component2 from '../../components/component2'
import { useForm } from 'react-hook-form';

interface ContactFormData {
	name: string;
	email: string;
	message: string;
}

export default function ContactPage() {

	const { register, handleSubmit } = useForm<ContactFormData>();
	const onSubmit = (data: ContactFormData) => {
		console.log("Form data:", data);
	};
	return (
		<main className="container mx-auto py-8 px-4">

			<div className="relative w-full max-w-[950px] mx-auto p-8 font-sans bg-white select-none">

				<div className="text-center max-w-[720px] mx-auto mb-16 relative z-10">
					<h2 className="text-[44px] md:text-[52px] font-black italic text-black mb-3 tracking-wide leading-tight">
						Get in Touch with Us
					</h2>
					<p className="text-black font-bold text-sm md:text-[15px] leading-relaxed px-4">
						Have questions or need assistance? Our team is here to help. Reach out today
						and we'll get back to you as soon as possible!
					</p>
				</div>

				<div className="relative w-full max-w-[580px] mx-auto pt-[90px] pb-10">

					<div className="absolute top-0 -right-16 w-32 h-32 bg-gradient-to-br from-[#2a2438] to-[#4c5b5c] [clip-path:polygon(50%_0%,_90%_20%,_100%_60%,_75%_95%,_25%_95%,_0%_60%,_10%_20%)] z-0 hidden sm:block"></div>
					<div className="absolute top-36 -right-20 w-32 h-32 bg-gradient-to-br from-[#402240] to-[#4c5b5c] [clip-path:polygon(50%_0%,_90%_20%,_100%_60%,_75%_95%,_25%_95%,_0%_60%,_10%_20%)] z-0 hidden sm:block"></div>

					<div className="absolute bottom-24 -left-16 w-28 h-28 bg-gradient-to-tr from-[#634046] to-[#d68565] [clip-path:polygon(50%_0%,_90%_20%,_100%_60%,_75%_95%,_25%_95%,_0%_60%,_10%_20%)] z-0 hidden sm:block"></div>
					<div className="absolute -bottom-8 -left-20 w-32 h-32 bg-gradient-to-tr from-[#402240] to-[#b86b5c] [clip-path:polygon(50%_0%,_90%_20%,_100%_60%,_75%_95%,_25%_95%,_0%_60%,_10%_20%)] z-0 hidden sm:block"></div>

					<div className="forma absolute top-0 left-0 w-full h-[220px] bg-[#2d294a] rounded-[35px] shadow-xl z-0 p-6 flex flex-col gap-[18px] border border-[#3b375a]">
						<div className="w-full bg-[#6E5576]/50 text-white font-black italic px-6 py-[14px] rounded-xl text-lg tracking-wide opacity-90">
							Name
						</div>
						<div className="w-full bg-[#5c5470]/50 text-white font-black italic px-6 py-[14px] rounded-xl text-lg tracking-wide opacity-90">
							Email
						</div>
					</div>

					{/* Formaga onSubmit hodisasi ulandi */}
					<form
						onSubmit={handleSubmit(onSubmit)}
						className="relative z-10 w-full bg-[#353054] rounded-[35px] p-6 md:p-7 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] flex flex-col gap-[18px] border border-[#443f66] mt-6"
					>

						<div className="w-full">
							<input
								type="text"
								placeholder="Name"
								{...register("name")}
								className="w-full bg-[#6E5576] placeholder-white text-white font-black italic px-6 py-[14px] rounded-xl outline-none border border-transparent focus:border-[#ffb076] transition-all text-lg tracking-wide shadow-inner"
							/>
						</div>

						<div className="w-full">
							<input
								type="email"
								placeholder="Email"
								{...register("email")}
								className="w-full bg-[#6E5576] placeholder-white text-white font-black italic px-6 py-[14px] rounded-xl outline-none border border-transparent focus:border-[#ffb076] transition-all text-lg tracking-wide shadow-inner"
							/>
						</div>

						<div className="w-full">
							<textarea
								placeholder="Message"
								rows={4}
								{...register("message")}
								className="w-full bg-[#6E5576] placeholder-white text-white font-black italic px-6 py-[14px] rounded-xl outline-none border border-transparent focus:border-[#ffb076] transition-all text-lg tracking-wide resize-none shadow-inner h-[110px]"
							></textarea>
						</div>

						<button
							type="submit"
							className="w-full mt-2 bg-gradient-to-r from-[#94376c] via-[#7a545a] to-[#e08f62] hover:opacity-95 text-white py-4 rounded-xl text-xl font-black italic tracking-wider transition-opacity shadow-lg"
						>
							Send
						</button>

					</form>
				</div>

			</div>


			<Component />
			<div className="gap"></div>
			<Component2 />
		</main>
	);
}
