import { useState } from "react";
import {
  FileText,
  CreditCard,
  User,
  Home,
  GraduationCap,
  DollarSign,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Volume2,
  ShieldAlert,
  AlertTriangle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Language, getTranslation } from "../utils/translations";

interface Document {
  id: string;
  nameKey: string;
  icon: typeof FileText;
  status: "empty" | "uploaded" | "verified";
  explanationKey: string;
}

interface DocumentChecklistProps {
  taskName: string;
  language: Language;
}

export function DocumentChecklist({ taskName, language }: DocumentChecklistProps) {
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  
  const t = (key: any) => getTranslation(language, key);

  // Mock data based on task
  const getDocuments = (): Document[] => {
    // Check if it's education loan or शिक्षा ऋण
    const isEducationLoan = 
      taskName.toLowerCase().includes("education") || 
      taskName.toLowerCase().includes("loan") ||
      taskName.includes("शिक्षा") ||
      taskName.includes("ऋण");
      
    if (isEducationLoan) {
      return [
        {
          id: "1",
          nameKey: "aadhaarCard",
          icon: CreditCard,
          status: "empty",
          explanationKey: "aadhaarExplanation",
        },
        {
          id: "2",
          nameKey: "markSheets",
          icon: GraduationCap,
          status: "empty",
          explanationKey: "markSheetsExplanation",
        },
        {
          id: "3",
          nameKey: "admissionLetter",
          icon: FileText,
          status: "empty",
          explanationKey: "admissionLetterExplanation",
        },
        {
          id: "4",
          nameKey: "incomeProof",
          icon: DollarSign,
          status: "empty",
          explanationKey: "incomeProofExplanation",
        },
        {
          id: "5",
          nameKey: "addressProof",
          icon: Home,
          status: "empty",
          explanationKey: "addressProofExplanation",
        },
        {
          id: "6",
          nameKey: "panCard",
          icon: CreditCard,
          status: "empty",
          explanationKey: "panCardExplanation",
        },
      ];
    }

    // Default for other tasks
    return [
      {
        id: "1",
        nameKey: "aadhaarCard",
        icon: CreditCard,
        status: "empty",
        explanationKey: "aadhaarExplanation",
      },
      {
        id: "2",
        nameKey: "panCard",
        icon: CreditCard,
        status: "empty",
        explanationKey: "panCardExplanation",
      },
    ];
  };

  const documents = getDocuments();

  const toggleExpand = (docId: string) => {
    setExpandedDoc(expandedDoc === docId ? null : docId);
  };

  const playAudio = (docId: string, text: string) => {
    setPlayingAudio(docId);
    
    // Use Web Speech API for text-to-speech
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
      utterance.rate = 0.9;
      
      utterance.onend = () => {
        setPlayingAudio(null);
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      // Fallback - just simulate playback
      setTimeout(() => setPlayingAudio(null), 2000);
    }
  };

  const getStatusIcon = (status: Document["status"]) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="w-6 h-6 text-green-600" />;
      case "uploaded":
        return <CheckCircle2 className="w-6 h-6 text-blue-600" />;
      default:
        return <Circle className="w-6 h-6 text-gray-300" />;
    }
  };

  return (
    <div className="px-4 pb-8">
      {/* Task Summary Card */}
      <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-3xl p-6 mb-6 border-3 border-orange-300 shadow-md">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-3xl mb-2">📝</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {taskName}
            </h2>
            <p className="text-base text-gray-700 font-medium">
              {t("verifiedBy")}
            </p>
          </div>
          <Badge className="bg-green-100 text-green-800 border-2 border-green-400 px-3 py-1.5 text-sm font-bold">
            ✓ {t("trusted")}
          </Badge>
        </div>
        <div className="flex items-center gap-2 mt-4 text-sm text-orange-800 bg-white/50 rounded-xl px-3 py-2">
          <ShieldAlert className="w-5 h-5" />
          <span className="font-medium">{t("lastUpdated")}</span>
        </div>
      </div>

      {/* Document Checklist */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="text-2xl">📚</span>
          {t("requiredDocuments")} ({documents.length})
        </h3>
        <div className="space-y-4">
          {documents.map((doc) => {
            const Icon = doc.icon;
            const isExpanded = expandedDoc === doc.id;
            const docName = t(doc.nameKey);
            const docExplanation = t(doc.explanationKey);

            return (
              <div
                key={doc.id}
                className="bg-white rounded-3xl border-3 border-orange-200 overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center border-2 border-orange-300">
                      <Icon className="w-7 h-7 text-orange-700" />
                    </div>

                    {/* Document Name */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-lg">{docName}</h4>
                    </div>

                    {/* Status */}
                    <div className="flex-shrink-0">
                      {getStatusIcon(doc.status)}
                    </div>
                  </div>

                  {/* Expand Button */}
                  <button
                    onClick={() => toggleExpand(doc.id)}
                    className="w-full mt-4 flex items-center justify-between px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl hover:from-amber-100 hover:to-orange-100 transition-colors border-2 border-orange-200"
                  >
                    <span className="text-base font-bold text-orange-800">
                      {t("whyNeeded")}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-orange-800" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-orange-800" />
                    )}
                  </button>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t-2 border-orange-100">
                      <p className="text-base text-gray-800 leading-relaxed mb-4 font-medium">
                        {docExplanation}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => playAudio(doc.id, docExplanation)}
                        className="text-base border-2 border-green-300 text-green-800 hover:bg-green-50 bg-green-50 font-bold px-4 py-2 h-auto rounded-xl"
                      >
                        <Volume2
                          className={`w-5 h-5 mr-2 ${
                            playingAudio === doc.id ? "animate-pulse" : ""
                          }`}
                        />
                        {playingAudio === doc.id ? t("playing") : t("listen")}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety & Fraud Awareness */}
      <div className="bg-red-50 border-3 border-red-300 rounded-3xl p-6 mb-6 shadow-md">
        <div className="flex items-start gap-3 mb-4">
          <div className="text-3xl">⚠️</div>
          <div>
            <h3 className="font-bold text-red-900 text-lg mb-1">
              {t("youDoNotNeed")}
            </h3>
            <p className="text-base text-red-800 font-medium">
              {t("fraudAwareness")}
            </p>
          </div>
        </div>

        <ul className="space-y-3">
          <li className="flex items-start gap-3 bg-white/50 rounded-xl p-3 border-2 border-red-200">
            <span className="text-red-600 font-bold text-2xl">✕</span>
            <p className="text-base text-red-900 font-medium">
              <strong>{t("cashPayment")}</strong> - {t("cashPaymentDesc")}
            </p>
          </li>
          <li className="flex items-start gap-3 bg-white/50 rounded-xl p-3 border-2 border-red-200">
            <span className="text-red-600 font-bold text-2xl">✕</span>
            <p className="text-base text-red-900 font-medium">
              <strong>{t("aadhaarOTP")}</strong> - {t("aadhaarOTPDesc")}
            </p>
          </li>
          <li className="flex items-start gap-3 bg-white/50 rounded-xl p-3 border-2 border-red-200">
            <span className="text-red-600 font-bold text-2xl">✕</span>
            <p className="text-base text-red-900 font-medium">
              <strong>{t("originalDocs")}</strong> - {t("originalDocsDesc")}
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}