export default function Programs() {
    const programs = [
        {
        title: "Corner Talks",
        description: "Sesi sharing dari praktisi industri dan alumni sukses",
        icon: "💬",
        color: "bg-yellow-100",
        },
        {
        title: "Ekno Classes",
        description: "Kelas tambahan skill development dan workshop teknis",
        icon: "📚",
        color: "bg-green-100",
        },
        {
        title: "Project Work",
        description: "Mengerjakan project nyata dengan bimbingan mentor",
        icon: "⚙️",
        color: "bg-blue-100",
        },
        {
        title: "Mentoring",
        description: "Sesi konsultasi personal dengan mentor berpengalaman",
        icon: "👥",
        color: "bg-pink-100",
        },
    ]

    return (
        <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program) => (
                <div key={program.title} className={`${program.color} rounded-2xl p-6 hover:shadow-lg transition-shadow`}>
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{program.description}</p>
                </div>
            ))}
            </div>
        </div>
        </section>
    )
}
