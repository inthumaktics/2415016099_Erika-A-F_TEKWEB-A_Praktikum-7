export default function Testimonials() {
    const testimonials = [
        {
        name: "Budi Santoso",
        role: "Mahasiswa Sistem Informasi",
        text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
        avatar: "/placeholder.svg?height=50&width=50",
        },
        {
        name: "Budi Santoso",
        role: "Mahasiswa Sistem Informasi",
        text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
        avatar: "/placeholder.svg?height=50&width=50",
        },
        {
        name: "Budi Santoso",
        role: "Mahasiswa Sistem Informasi",
        text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
        avatar: "/placeholder.svg?height=50&width=50",
        },
        {
        name: "Budi Santoso",
        role: "Mahasiswa Sistem Informasi",
        text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
        avatar: "/placeholder.svg?height=50&width=50",
        },
    ]

    return (
        <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                    <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full bg-gray-200"
                    />
                    <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-blue-600">{testimonial.role}</p>
                    </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{testimonial.text}</p>
                </div>
            ))}
            </div>
        </div>
        </section>
    )
}
