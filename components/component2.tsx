import hmerinda from '../assets/hmerinda.png'
import dilan from '../assets/dilanspecter.png'
import Image from 'next/image'

export default function Teammembers() {

    const teamMembers = [
        {
            id: 1,
            name: "H. Merinda",
            role: "CEO & Co-Founder",
            image: hmerinda,
        },
        {
            id: 2,
            name: "Dilan Specter",
            role: "Head Engineer",
            image: dilan,
        }
    ];

    return (
        <div>
            <div className="w-full max-w-[1200px] mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center font-sans">

                <div className="flex flex-col items-start gap-4 text-left">
                    <span className="text-[#10b981] font-bold text-sm tracking-wider uppercase">
                        Our Team
                    </span>
                    <h2 className="text-[#1e293b] text-4xl md:text-5xl font-extrabold leading-tight">
                        Meet Our Expert Team
                    </h2>

                    <div className="text-gray-400 text-sm flex flex-col gap-4 mt-2">
                        <p>
                            Proin ullamcorper pretium orci. Donec necscele risque leo.
                            Nam massa dolor imperdiet neccon sequata congue idsem.
                            Maecenas malesuada faucibus finibus.
                        </p>
                        <p>
                            Proin ullamcorper pretium orci. Donec necscele risque leo.
                            Nam massa dolor imperdiet neccon sequata congue idsem.
                            Maecenas malesuada faucibus finibus.
                        </p>
                    </div>

                    <button className="mt-4 bg-[#48436c] hover:bg-[#383456] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm shadow-md">
                        View All Members
                    </button>
                </div>

                {teamMembers.map((member) => (
                    <div key={member.id} className="relative w-full h-[400px] flex flex-col justify-end">

                        <div className="absolute inset-0 w-full h-[85%] rounded-[20px] overflow-hidden">
                            <Image
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="relative z-10 w-[85%] mx-auto bg-white rounded-[20px] p-5 text-center shadow-xl border border-gray-50 flex flex-col gap-2">
                            <h3 className="text-[#1e293b] text-xl font-bold">
                                {member.name}
                            </h3>
                            <p className="text-gray-400 text-xs font-medium">
                                {member.role}
                            </p>

                            <div className="flex justify-center gap-4 mt-2 text-[#48436c]">
                                <a href="#" className="hover:text-[#10b981] transition-colors">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.77-1 1-1h2V2h-3c-2.9 0-4 1.5-4 4v2z" />
                                    </svg>
                                </a>
                                <a href="#" className="hover:text-[#10b981] transition-colors">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                                <a href="#" className="hover:text-[#10b981] transition-colors">
                                    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                </a>
                                <a href="#" className="hover:text-[#10b981] transition-colors">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}