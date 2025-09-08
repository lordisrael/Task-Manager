import Image from "next/image";

export default function Home() {
  return (
    <div className="relative w-full h-screen font-sans overflow-hidden">
      {/* Fullscreen background image with transparency */}
      <Image src="/wallpaper.jpg" alt="Wallpaper" fill priority className="object-cover w-full h-full absolute top-0 left-0 opacity-60 z-0" />
      {/* Overlay content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 className="font-bold text-4xl text-white drop-shadow mb-4">Welcome to Task Manager</h1>
        <p className="text-lg text-white drop-shadow mb-8">Manage your tasks efficiently and effectively.</p>
        <div className="mb-8">
          <span className="text-5xl font-extrabold text-white drop-shadow-lg tracking-wide">All the world</span>
        </div>
        <div className="flex gap-6">
          <a href="/auth/login" className="px-8 py-3 rounded-lg bg-blue-200 text-blue-800 font-semibold shadow hover:bg-blue-300 transition">Login</a>
          <a href="/auth/signup" className="px-8 py-3 rounded-lg bg-blue-200 text-blue-800 font-semibold shadow hover:bg-blue-300 transition">Signup</a>
        </div>
      </div>
      <footer className="absolute bottom-0 w-full z-20">
        <p className="text-sm text-center text-white/80 pb-4">
          &copy; 2025 Task Manager. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
