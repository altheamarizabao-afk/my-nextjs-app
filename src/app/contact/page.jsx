"use client"
import React from 'react'
import { useRouter } from 'next/navigation';

export default function Contact() {
    const router = useRouter();

  return (
  <div className="flex flex-1 justify-center items-center bg-blue-200">

  <div className="bg-blue-400 border-white py-4 px-6 rounded-lg shadow border">
  <p className="font-bold text-2xl text-center text-white">Contact</p>
  <p className="text-lg text-white">Gmail: altheamariz.abao@hcdc.edu.ph</p>

  <button onClick={() => router.back()} className="bg-blue-500 hover:bg-blue-700 py-2 px-4 rounded-4xl shadow">
    Back to Home
  </button>
</div>
</div>
  );
}
 