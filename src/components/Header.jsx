export default function Header() {
    const navItems = ["Home", "About", "Program", "Project", "Testimonies", "Contact"]

    return (
        <header className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 bg-white rounded-sm"></div>
                </div>
                <div>
                <div className="text-lg font-bold text-gray-900">Ruang</div>
                <div className="text-xs text-blue-600 font-semibold">Kreatif</div>
                </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                    {item}
                </a>
                ))}
            </nav>
            </div>
        </div>
        </header>
    )
}
