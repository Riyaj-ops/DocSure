import { Mic, X } from "lucide-react";
import { Button } from "./ui/button";
import { Language, getTranslation } from "../utils/translations";

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  isListening: boolean;
  language: Language;
}

export function VoiceModal({ isOpen, onClose, isListening, language }: VoiceModalProps) {
  const t = (key: any) => getTranslation(language, key);
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 max-w-sm w-full border-4 border-orange-300 shadow-2xl">
        <div className="flex justify-end mb-4">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white hover:bg-orange-100 flex items-center justify-center border-2 border-orange-300"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="text-center">
          <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <Mic className={`w-14 h-14 text-white ${isListening ? 'animate-pulse' : ''}`} />
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {isListening ? t("listening") : t("speakNow")}
          </h3>
          <p className="text-lg text-gray-700 mb-8 font-medium leading-relaxed">
            {t("speakClearly")}
          </p>

          <Button
            onClick={onClose}
            variant="outline"
            className="w-full h-14 rounded-2xl border-3 border-orange-400 text-orange-900 hover:bg-white bg-white font-bold text-base"
          >
            {t("cancel")}
          </Button>
        </div>
      </div>
    </div>
  );
}