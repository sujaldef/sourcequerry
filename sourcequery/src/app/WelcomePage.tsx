"use client";

import Spline from "@splinetool/react-spline";

export default function WelcomePage({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="w-screen h-screen relative">
          <Spline
        scene="https://prod.spline.design/8wcmltEh72ClNF2t/scene.splinecode" 
      />

      <button
        onClick={onEnter}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-green-700 text-white rounded-lg shadow-lg hover:bg-green-600 transition"
      >
        Enter Chat
      </button>
    </div>
  );
}
