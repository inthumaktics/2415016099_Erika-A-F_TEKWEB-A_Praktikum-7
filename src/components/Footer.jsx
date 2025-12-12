export default function Footer() {
    return (
        <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <div className="w-5 h-5 bg-blue-600 rounded-sm"></div>
                </div>
                <div>
                    <div className="text-lg font-bold">Ruang</div>
                    <div className="text-xs text-blue-300 font-semibold">Kreatif</div>
                </div>
                </div>
                <p className="text-sm text-blue-200 mb-4 max-w-md leading-relaxed">
                Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan ide, Inovasi, kreativitas dan
                kolaborasi multidisiplin.
                </p>
                <div className="space-y-2 text-sm text-blue-200">
                <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    </svg>
                    <span>Jl. Ringroad Selatan, Sleman, Yogyakarta, Kec. Banguntapan, Bantul, DIY 55198</span>
                </div>
                <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                    </svg>
                    <span>ruang_ekspresi@ruangkreatif.sch.id</span>
                </div>
                <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                    </svg>
                    <span>+6281 213333</span>
                </div>
                </div>
            </div>

            <div>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-blue-200">
                <li>
                    <a href="#home" className="hover:text-white transition-colors">
                    Home
                    </a>
                </li>
                <li>
                    <a href="#about" className="hover:text-white transition-colors">
                    About
                    </a>
                </li>
                <li>
                    <a href="#program" className="hover:text-white transition-colors">
                    Program
                    </a>
                </li>
                <li>
                    <a href="#project" className="hover:text-white transition-colors">
                    Project
                    </a>
                </li>
                <li>
                    <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                    </a>
                </li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold mb-4">Programs</h4>
                <ul className="space-y-2 text-sm text-blue-200">
                <li>
                    <a href="#" className="hover:text-white transition-colors">
                    Corner Talks
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-white transition-colors">
                    Ekno Classes
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-white transition-colors">
                    Project Work
                    </a>
                </li>
                <li>
                    <a href="#" className="hover:text-white transition-colors">
                    Mentoring
                    </a>
                </li>
                </ul>
            </div>
            </div>

            <div className="border-t border-blue-800 mt-8 pt-8 text-center text-sm text-blue-300">
            <p>© 2025 Ruang Ekspresi | All Rights Reserved</p>
            </div>
        </div>
        </footer>
    )
}
