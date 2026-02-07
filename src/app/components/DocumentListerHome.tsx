import { Mic, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Language, getTranslation } from "../utils/translations";

interface DocumentListerHomeProps {
  onSearch: (query: string) => void;
  onVoiceSearch: () => void;
  language: Language;
}

export function DocumentListerHome({ onSearch, onVoiceSearch, language }: DocumentListerHomeProps) {
  const t = (key: any) => getTranslation(language, key);
  
  const examples = [
    t("educationLoan"),
    t("bankAccount"),
    t("scholarship")
  ];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] px-4 pt-6 pb-8">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {/* Icon */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">📋</div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-3 leading-snug">
            {t("homeTitle")}
          </h1>
          <p className="text-lg text-gray-700">
            {t("homeSubtitle")}
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="space-y-6 mt-4">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-orange-600" />
            <Input
              type="text"
              name="search"
              placeholder={t("searchPlaceholder")}
              className="pl-14 h-16 text-lg rounded-3xl border-3 border-orange-300 focus:border-orange-500 bg-white shadow-sm"
            />
          </div>

          {/* Examples */}
          <div className="space-y-4">
            <p className="text-base text-gray-600 text-center font-medium">{t("popularSearches")}</p>
            <div className="flex flex-col gap-3">
              {examples.map((example, index) => {
                const icons = ["🎓", "🏦", "📚"];
                return (
                  <button
                    key={example}
                    type="button"
                    onClick={() => onSearch(example)}
                    className="w-full px-5 py-4 bg-gradient-to-r from-amber-100 to-orange-100 text-orange-900 rounded-2xl text-base font-semibold hover:from-amber-200 hover:to-orange-200 transition-all shadow-sm border-2 border-orange-200 flex items-center gap-3"
                  >
                    <span className="text-2xl">{icons[index]}</span>
                    <span>{example}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-6">
            <Button
              type="submit"
              className="w-full h-16 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-3xl text-lg font-semibold shadow-lg"
            >
              {t("getDocuments")}
            </Button>
            
            <Button
              type="button"
              variant="outline"
              onClick={onVoiceSearch}
              className="w-full h-16 border-3 border-orange-500 text-orange-700 hover:bg-orange-50 rounded-3xl text-lg font-semibold bg-white"
            >
              <Mic className="w-6 h-6 mr-2" />
              {t("useVoice")}
            </Button>
          </div>
        </form>
      </div>

      {/* Trust Indicator */}
      <div className="mt-8 text-center bg-green-50 border-2 border-green-300 rounded-2xl p-4">
        <p className="text-base text-green-800 font-medium">
          {t("trustIndicator")}
        </p>
      </div>
    </div>
  );
}