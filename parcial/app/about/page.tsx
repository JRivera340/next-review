import Link from "next/link";

export default function About() {
    return(
        <div className="bg-green-800 min-h-screen p-8">            
            <h1 className="text-yellow-500 text-3xl">About us</h1>
            <Link href="/user">Me</Link>
        </div>
    );
}