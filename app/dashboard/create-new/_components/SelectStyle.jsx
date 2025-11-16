"use client";
import React from "react";
import Image from "next/image";

const styleOptions = [
   {
      id: "realistic",
      label: "Realistic",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
   },
   {
      id: "cartoon",
      label: "Cartoon",
      image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=80",
   },
   {
      id: "comic",
      label: "Comic",
      image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80",
   },
   {
      id: "watercolor",
      label: "WaterColor",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80",
   },
   {
      id: "gta",
      label: "GTA",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
   },
];

export default function SelectStyle({ value = "", duration = "15s", onValueChange, onDurationChange }) {
   const handleClick = (id) => {
      onValueChange?.(id);
   };

   const durations = ["15s", "30s", "45s", "60s"];

return (
    <div>
        <div className="w-full overflow-x-auto  hide-scrollbar py-4">
            
            <div className="flex gap-6 sm:gap-8 items-start">
                {styleOptions.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        onClick={() => handleClick(s.id)}
                        className={`group relative border-4 border-transparent shrink-0 w-40 h-56 rounded-xl overflow-hidden transition-all transform-gpu duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-purple-300/40 hover:border-purple-600 hover:shadow-[0_10px_30px_rgba(124,58,237,0.14)] hover:-translate-y-1 cursor-pointer ${
                            value === s.id
                                ? "border-purple-600 ring-4 ring-purple-300/40 shadow-[0_18px_40px_rgba(124,58,237,0.24)] -translate-y-1"
                                : ""
                        }`}
                    >
                        <Image
                            src={s.image}
                            alt={s.label}
                            fill
                            className="object-cover transform transition-transform duration-300 group-hover:scale-105 group-focus:scale-105"
                        />

                        <div className="absolute inset-0 pointer-events-none bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-90" />

                        <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
                            <span className="text-sm text-white font-semibold">{s.label}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
            <div>
                <h4 className="text-sm font-medium text-gray-700">Duration</h4>
                <p className="text-xs text-gray-500">Select how long the generated video should be</p>
            </div>
            <div className="flex gap-2">
                {durations.map((d) => (
                    <button
                        key={d}
                        type="button"
                        onClick={() => onDurationChange?.(d)}
                        className={`px-3 py-2 rounded-md text-sm font-semibold border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-200 ${
                            duration === d
                                ? "bg-purple-600 text-white border-transparent"
                                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                        }`}
                    >
                        {d}
                    </button>
                ))}
            </div>
        </div>

        <style jsx>{`
            .hide-scrollbar {
                -ms-overflow-style: none; /* IE and Edge */
                scrollbar-width: none; /* Firefox */
            }
            /* small helper styles to keep the cards spaced and show purple halo */
            .style-card-gap {
                padding-left: 0.375rem;
                padding-right: 0.375rem;
            }
            .hide-scrollbar::-webkit-scrollbar {
                display: none; /* Chrome, Safari, Opera */
            }
        `}</style>
    </div>
);
}
