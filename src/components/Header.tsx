type HeaderProps = {
  className?: string; // اضافه شدن قابلیت دریافت کلاس از بیرون
};

export default function Header({ className }: HeaderProps) {
  return (
    <header className={`w-full flex justify-center items-center p-4 text-blue-950 ${className || ""}`}>
      <div className="flex flex-row-reverse items-center gap-3">
        <img src="/logo.png" alt="logo" className="w-19" />
        <h1 className="text-2xl font-bold tracking-wide">
          تحول دیجیتال با سیما آترون - طرح تحول بیمارستان خاتم قم
        </h1>
        <button
          onClick={() => {
            const elem = document.documentElement;
            if (elem.requestFullscreen) elem.requestFullscreen();
          }}
          className="ml-4 px-3 py-1 text-xs text-white rounded-md hover:bg-cyan-700 transition"
        >
          [ |    | ]
        </button>
      </div>
    </header>
  );
}
