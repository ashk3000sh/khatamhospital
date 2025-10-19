
import { useNavigate } from "react-router-dom";

interface FooterNavProps {
  prevPage?: string;
  nextPage?: string;
  firstPage?: string;
}

export default function FooterNav({ prevPage, nextPage, firstPage }: FooterNavProps) {
  const navigate = useNavigate();

  const handleNavigation = (path?: string) => {
    if (path) navigate(path);
  };

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-gray-200 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto px-4">
        {/* اسلاید اول */}
        <button
          onClick={() => handleNavigation(firstPage)}
          className="text-gray-700 hover:text-blue-600 transition font-medium"
        >
          اسلاید اول
        </button>

        {/* صفحه قبلی */}
        <button
          onClick={() => handleNavigation(prevPage)}
          className="text-gray-700 hover:text-blue-600 transition font-medium"
        >
          قبلی
        </button>

        {/* صفحه بعدی */}
        <button
          onClick={() => handleNavigation(nextPage)}
          className="text-gray-700 hover:text-blue-600 transition font-medium"
        >
          بعدی
        </button>
      </div>
    </footer>
  );
}
