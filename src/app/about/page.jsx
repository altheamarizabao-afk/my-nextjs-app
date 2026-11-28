"use client";
import { useRouter } from "next/navigation";
import React from 'react'

export default function About() {
 const router = useRouter();

  return (
    <div className="flex flex-1 justify-center items-center bg-blue-200 ">

    <div className="bg-blue-400 border-b-blue-950 py-4 px-6 rounded-lg shadow border">
    <p className="font-bold text-2xl text-center text-white">About</p>

    <img className="w-64 rounded-full shadow-lg" src = "https://i.pinimg.com/736x/9d/62/05/9d6205b2ae3ca20b9574897013326d5b.jpg"></img>

<button onClick={() => router.back()} className="bg-blue-500 hover:bg-blue-700 py-2 px-4 rounded-4xl shadow">
    Back to Home
  </button>
    </div>
    </div>
  )
}