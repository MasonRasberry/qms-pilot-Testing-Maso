"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div >
        <h1 className="text-3xl font-bold text-center mt-20">Welcome to QMS Pilot</h1>
        <div style ={{ display: "flex", justifyContent: "center", marginTop: "40px", gap: "20px" }}>
            <button className="px-6 py-3 bg-blue-600 text-white  hover:bg-blue-700 transition-colors" onClick={() => alert("This is a demo. Document creation is not implemented yet.")}>
                Create Document
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white  hover:bg-blue-700 transition-colors" onClick={() => alert("This is a demo. Account management is not implemented yet.")}>
                Account Management
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white  hover:bg-blue-700 transition-colors" onClick={() => alert("This is a demo. Company management is not implemented yet.")}>
                Company Management
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white  hover:bg-blue-700 transition-colors" onClick={() => router.push("/login")}>
                Log Out
            </button>
        </div>
    </div>
  );
}