import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center p-5">
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <h2 className="text-2xl font-semibold mt-3">Oops! Page Not Found</h2>
      <p className="text-gray-500 mt-2">
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-5 bg-[#244D3F] text-white px-5 py-2 rounded-lg"
      >
        ⬅ Go Back Home
      </Link>
    </div>
  );
}
