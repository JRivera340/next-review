import Link from "next/link";

export default function User(){
    return(
        <div className="bg-indigo-500 min-h-svh p-8">
            <h1 className="text-white text-3xl">Soy un user test</h1>
            <Link href="/">Home</Link>
        </div>

    );
}