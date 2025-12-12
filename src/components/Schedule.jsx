export default function Schedule() {
    const sessions = [
        {
        title: "Sesi Pagi",
        time: "09.00 - 12.00 WIB",
        description: "Workshop, Corner Talks, dan Ekno Classes Intensif",
        color: "bg-yellow-100",
        },
        {
        title: "Sesi Sore",
        time: "13.00 - 18.00 WIB",
        description: "Project Work, Mentoring, dan Collaboration Session",
        color: "bg-green-100",
        },
    ]

    return (
        <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Jadwal & <span className="text-blue-600">Program Kegiatan</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
            Program terstruktur yang dirancang untuk menyelaraskan pembelajaran dan pengembangan skill Terbaik
            </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-2 text-blue-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
                </svg>
                <span className="font-semibold">Setiap Sabtu</span>
            </div>
            </div>

            <div className="space-y-4">
            {sessions.map((session) => (
                <div key={session.title} className="flex items-start space-x-4 bg-white rounded-xl p-4 shadow-sm">
                <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900">{session.title}</h4>
                    <span className={`${session.color} px-3 py-1 rounded-full text-xs font-medium text-gray-800`}>
                        {session.time}
                    </span>
                    </div>
                    <p className="text-sm text-gray-600">{session.description}</p>
                </div>
                </div>
            ))}
            </div>
        </div>
        </section>
    )
}
