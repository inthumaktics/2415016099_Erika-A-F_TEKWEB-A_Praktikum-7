export default function Hero() {
    const tags = [
        { label: "Ideation", color: "bg-yellow-200" },
        { label: "Creation", color: "bg-green-200" },
        { label: "Collaboration", color: "bg-blue-200" },
        { label: "Guidance & Support", color: "bg-pink-200" },
    ]

    return (
        <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                RUANG EKSPRESI : <span className="text-blue-600">Wadah kreatif & Kompetitif Mahasiswa</span>
            </h1>

            <div className="flex flex-wrap gap-3 mt-8">
                {tags.map((tag) => (
                <span key={tag.label} className={`${tag.color} px-6 py-2 rounded-full text-sm font-medium text-gray-800`}>
                    {tag.label}
                </span>
                ))}
            </div>
            </div>

            <div className="relative">
            <img
                src="/images/desktop-20-201.png"
                alt="Students collaborating"
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
            />
            </div>
        </div>
        </section>
    )
}
