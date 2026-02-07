import { ArrowLeft, Mic, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { Language, getTranslation } from "../utils/translations";

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  onLanguageToggle?: () => void;
  currentLanguage?: Language;
}

export function Header({
  showBack = false,
  onBack,
  onLanguageToggle,
  currentLanguage = "en",
}: HeaderProps) {
  const t = (key: any) => getTranslation(currentLanguage, key);
  
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-orange-200 px-4 py-4">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {/* Left: Back button or Simple text */}
        <div className="flex items-center gap-3">
          {showBack && onBack ? (
            <button
              onClick={onBack}
              className="w-12 h-12 rounded-full bg-white hover:bg-orange-100 flex items-center justify-center transition-colors shadow-sm"
            >
              <ArrowLeft className="w-6 h-6 text-orange-700" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="text-2xl">📄</div>
              <span className="text-lg font-semibold text-orange-900">
                {currentLanguage === "en" ? "Document Helper" : "दस्तावेज़ सहायक"}
              </span>
            </div>
          )}
        </div>

        {/* Right: Language toggle */}
        <button
          onClick={onLanguageToggle}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-orange-100 transition-colors shadow-sm border-2 border-orange-200"
        >
          <Globe className="w-5 h-5 text-orange-700" />
          <span className="text-base font-semibold text-orange-900">
            {currentLanguage === "en" ? "हिं" : "EN"}
          </span>
        </button>
      </div>
    </header>
  );
}