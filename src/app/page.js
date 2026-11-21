import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <div className="min-h-max 
    flex-1 
    flex justify-center items-center
   bg-blue-200 
   flex-col gap-2"
   >
    <Link 
    className="bg-blue-500 py-2 px-4
    rounded-lg shadow border hover:scale-105 transition-transform"
    href="/contact"
    >
      Go to Contact
    </Link>

    <Link 
    className="bg-blue-500 py-2 px-4
    rounded-lg shadow border hover:scale-105 transition-transform"
    href="/about"
    >
      Go to About
    </Link>
    </div>  
  );
}
