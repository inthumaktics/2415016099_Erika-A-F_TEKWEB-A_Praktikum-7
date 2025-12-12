"use client"

import { useState } from "react"

    export default function Showcase() {
    const [currentSlide, setCurrentSlide] = useState(0)

    const projects = [
        {
        category: "UI/UX Design",
        title: "Creative Portfolio Platform",
        description: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
        team: [
            { name: "Rudi Santoso", role: "Frontend Developer" },
            { name: "Rudi Santoso", role: "Frontend Developer" },
            { name: "Rudi Santoso", role: "Frontend Developer" },
        ],
        image: "/images/desktop-20-201.png",
        },
    ]

    return (
        <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Showcase <span className="text-blue-600">Student Projects</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
            Karya karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
            </p>
        </div>

        <div className="relative bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
                {projects[currentSlide].category}
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{projects[currentSlide].title}</h3>
                <p className="text-gray-600 mb-6">{projects[currentSlide].description}</p>

                <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Tim Pembuat :</h4>
                <div className="space-y-3">
                    {projects[currentSlide].team.map((member, index) => (
                    <div key={index} className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                        <div>
                        <div className="font-semibold text-gray-900">{member.name}</div>
                        <div className="text-sm text-blue-600">{member.role}</div>
                        </div>
                    </div>
                    ))}
                </div>
                </div>

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <span>Live Demo</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                </button>
            </div>

            <div>
                <img
                src={projects[currentSlide].image || "/placeholder.svg"}
                alt={projects[currentSlide].title}
                className="rounded-xl shadow-lg w-full"
                />
            </div>
            </div>

            <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            </button>

            <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            </button>
        </div>
        </section>
    )
}
