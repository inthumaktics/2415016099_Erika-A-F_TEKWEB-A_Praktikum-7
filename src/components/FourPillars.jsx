export default function FourPillars() {
    const pillars = [
        {
        title: "Ideation",
        description:
            "Mengembangkan ide-ide kreatif dari inovatif melalui brainstorming dan diskusi ideation yang terarah.",
        icon: "💡",
        color: "bg-yellow-100",
        },
        {
        title: "Creation",
        description: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan resources yang tersedia.",
        icon: "🎨",
        color: "bg-green-100",
        },
        {
        title: "Collaboration",
        description: "Bekerja sama dalam tim multidisiplin untuk menghasilkan solusi yang komprehensif.",
        icon: "🔍",
        color: "bg-blue-100",
        },
        {
        title: "Guidance & Support",
        description: "Mendapat bimbingan dari mentor berpengalaman dan dukungan komunitas dalam pembelajaran.",
        icon: "🎁",
        color: "bg-pink-100",
        },
    ]

    return (
        <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Empat Pilar <span className="text-blue-600">Ruang Ekspresi</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
                Komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik
            </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => (
                <div key={pillar.title} className={`${pillar.color} rounded-2xl p-6 hover:shadow-lg transition-shadow`}>
                <div className="text-4xl mb-4">{pillar.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{pillar.description}</p>
                </div>
            ))}
            </div>
        </div>
        </section>
    )
}
