export default function Home() {
  return (
    <div className="flex h-[calc(100vh-80px)] items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        {/* Logo / Judul */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold text-blue-600 tracking-tight">
            PiRadio
          </h1>
          <p className="text-gray-500 mt-3 text-sm">
            Silakan masuk untuk melanjutkan
          </p>
        </div>

        {/* Form Login */}
        <form className="space-y-5">
          {/* Username */}
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition">
            <span className="bg-gray-100 px-3 py-2 border-r border-gray-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.121 17.804A9 9 0 1118.879 17.8M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Username"
              className="w-full px-3 py-2 outline-none text-gray-700"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition">
            <span className="bg-gray-100 px-3 py-2 border-r border-gray-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 0v4m0 4h.01M5.636 18.364A9 9 0 1118.364 5.636 9 9 0 015.636 18.364z"
                />
              </svg>
            </span>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-3 py-2 outline-none text-gray-700"
            />
          </div>

          {/* Tombol Login */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 active:scale-[0.98] transition-transform"
          >
            Masuk
          </button>
        </form>

        {/* Tambahan bawah */}
        <p className="text-center text-gray-400 text-sm mt-6">
          © 2025 <span className="text-blue-600 font-semibold">PiRadio</span>. Semua hak dilindungi.
        </p>
      </div>
    </div>
  );
}
