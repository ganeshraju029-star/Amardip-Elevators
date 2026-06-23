"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Ramesh Babu",
    role: "Managing Director, Babu Infra Projects",
    place: "Kadapa",
    time: "2 months ago",
    top: "45%",
    left: "50%",
    text: "Amardip Elevators installed our passenger lift perfectly. The team handled the site work neatly, completed the installation on time, and delivered smooth lift performance.",
    img: "/reviewers/ramesh_babu.png",
  },
  {
    name: "Lakshmi Priya",
    role: "Principal Architect, Priya Design Studio",
    place: "Proddatur",
    time: "4 months ago",
    top: "28%",
    left: "42%",
    text: "Excellent elevator installation service. The cabin finishing, safety features, wiring work, and final testing were done professionally by Amardip Elevators.",
    img: "/reviewers/lakshmi_priya.png",
  },
  {
    name: "Sridhar Naidu",
    role: "President, Lakshmi Heights Residents Association",
    place: "Pulivendula",
    time: "1 month ago",
    top: "63%",
    left: "34%",
    text: "Their maintenance support is very reliable. Whenever we call, the service team responds quickly and keeps our lift running safely and smoothly.",
    img: "/reviewers/sridhar_naidu.png",
  },
  {
    name: "Haritha Devi",
    role: "Luxury Villa Owner",
    place: "Rayachoty",
    time: "3 months ago",
    top: "74%",
    left: "58%",
    text: "Amardip Elevators provided a premium home lift solution for our residence. The design is elegant, silent in operation, and very comfortable for daily use.",
    img: "/reviewers/haritha_devi.png",
  },
  {
    name: "Mohammed Arif",
    role: "Chief Facilities Manager, RIMS Hospital",
    place: "Badvel",
    time: "5 months ago",
    top: "43%",
    left: "70%",
    text: "Very satisfied with their lift modernization work. They upgraded our old elevator with better safety, smooth door operation, and improved ride quality.",
    img: "/reviewers/mohammed_arif.png",
  },
  {
    name: "Venkat Subbaiah",
    role: "Managing Director, Subbaiah Group of Institutions",
    place: "Rajampet",
    time: "6 months ago",
    top: "68%",
    left: "76%",
    text: "Very pleased with the heavy-duty elevator installation at our new college building. Amardip Elevators delivered top-notch safety compliance and smooth passenger transit.",
    img: "/reviewers/venkat_subbaiah.png",
  },
  {
    name: "Anand Krishna",
    role: "Chief Consultant, Krishna Ortho Clinic",
    place: "Jammalamadugu",
    time: "1 month ago",
    top: "20%",
    left: "26%",
    text: "Our hospital elevator requires 24/7 reliability for stretcher transportation. The team installed a silent, spacious, and highly efficient lift system that patient care relies on daily.",
    img: "/reviewers/anand_krishna.png",
  },
  {
    name: "Sandhya Rani",
    role: "Residential Architect & Designer",
    place: "Vempalli",
    time: "3 months ago",
    top: "54%",
    left: "44%",
    text: "Superb styling and customizations on the glass capsule lift. They integrated it perfectly into our luxury duplex layout. Highly recommend their design consulting team.",
    img: "/reviewers/sandhya_rani.png",
  },
];

export default function KadapaReviewsMap() {
  const [selectedReview, setSelectedReview] = useState(null);

  return (
    <section className="w-full bg-[#f6f8fb] px-4 py-10 md:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-600">
            Client Reviews From Kadapa
          </p>

          <h2 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
            Trusted by People Across Kadapa
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Click any location point on the real Kadapa map to view a premium
            Google-style 5-star elevator installation review.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="relative h-[480px] overflow-hidden rounded-[28px] border border-white bg-white shadow-2xl">
            <iframe
              title="Kadapa Map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d124438.33469033285!2d78.75620986927954!3d14.475306352932977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1719157500000!5m2!1sen!2sin"
              className="absolute inset-0 h-[calc(100%+50px)] w-full pointer-events-none"
              loading="lazy"
            />

            <div className="pointer-events-none absolute inset-0 bg-slate-950/10" />

            {reviews.map((review, index) => {
              const isSelected = selectedReview?.name === review.name;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedReview(review)}
                  className="absolute z-20 -translate-x-1/2 -translate-y-[85%] transition-all duration-300 hover:scale-110 group focus:outline-none"
                  style={{
                    top: review.top,
                    left: review.left,
                  }}
                  title={review.place}
                >
                  {/* Pulse Effect */}
                  <span className={`absolute left-[14px] top-[8px] block h-5 w-5 rounded-full ${
                    isSelected ? 'bg-red-400/60 animate-ping' : 'bg-red-400/30 group-hover:animate-ping'
                  }`} />
                  
                  <div className="relative h-12 w-12">
                    {/* SVG Map Pin */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      className={`h-full w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] transition-all duration-300 ${
                        isSelected 
                          ? 'fill-[#ea4335] scale-105 drop-shadow-[0_0_8px_rgba(234,67,53,0.7)]' 
                          : 'fill-[#ea4335] group-hover:fill-[#d93025]'
                      }`}
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    </svg>
                    
                    {/* Mini Profile Thumbnail inside Pin */}
                    <div className="absolute left-[14px] top-[8px] h-5 w-5 overflow-hidden rounded-full border border-white bg-slate-100 shadow-inner">
                      <img
                        src={review.img}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center">
            {selectedReview ? (
              <div className="relative w-full rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl">
                <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white p-2 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-full w-full">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={selectedReview.img}
                    alt={selectedReview.name}
                    className="h-16 w-16 rounded-full object-cover shadow-md"
                  />

                  <div>
                    <h3 className="text-xl font-extrabold text-[#1a73e8]">
                      {selectedReview.name}
                    </h3>
                    {selectedReview.role && (
                      <p className="text-xs font-semibold text-slate-500 mt-0.5">
                        {selectedReview.role}
                      </p>
                    )}

                    <div className="mt-0.5 text-lg tracking-wide text-[#fbbc04]">
                      ★★★★★
                    </div>

                    <p className="mt-0.5 text-xs font-medium text-slate-400">
                      {selectedReview.time}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-base leading-8 text-slate-700">
                  {selectedReview.text}
                </p>

                <p className="mt-5 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                  Location: {selectedReview.place}, Andhra Pradesh
                </p>
              </div>
            ) : (
              <div className="w-full rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl">
                <h3 className="text-xl font-extrabold text-slate-950">
                  Click Any Location Point
                </h3>

                <p className="mt-3 text-sm text-slate-600">
                  A Google-style 5-star elevator customer review will appear
                  here after clicking a 📍 marker.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}