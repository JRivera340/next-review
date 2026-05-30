import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-green-800 min-h-screen">
      <h1 className="text-yellow-500 text-3xl">Hola Mundo</h1>
      <Link href="/about">About us</Link>
    </div>
  );
}
