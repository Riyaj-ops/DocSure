import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { DocumentListerHome } from "./components/DocumentListerHome";
import { DocumentChecklist } from "./components/DocumentChecklist";
import { AIHelpPanel } from "./components/AIHelpPanel";
import { VoiceModal } from "./components/VoiceModal";
import { Language } from "./utils/translations";
import { useVoiceRecognition } from "./hooks/useVoiceRecognition";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";

type Screen = "home" | "checklist";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [selectedTask, setSelectedTask] = useState<string>("");
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("en");

  const handleVoiceResult = (transcript: string) => {
    console.log("Voice transcript:", transcript);
    
    // Process the transcript
    if (transcript.trim()) {
      handleSearch(transcript);
      setVoiceModalOpen(false);
      
      // Show success message
      toast.success(
        language === "en" 
          ? `Searching for: ${transcript}` 
          : `खोज रहे हैं: ${transcript}`
      );
    }
  };

  const handleVoiceError = (error: string) => {
    console.error("Voice error:", error);
    toast.error(
      language === "en"
        ? "Voice recognition failed. Please try again."
        : "आवाज़ पहचान विफल रही। कृपया पुनः प्रयास करें।"
    );
  };

  const { isListening, isSupported, startListening, stopListening } = useVoiceRecognition({
    language,
    onResult: handleVoiceResult,
    onError: handleVoiceError,
  });

  const handleSearch = (query: string) => {
    setSelectedTask(query);
    setCurrentScreen("checklist");
  };

  const handleVoiceSearch = () => {
    if (!isSupported) {
      toast.error(
        language === "en"
          ? "Voice recognition not supported in your browser"
          : "आपके ब्राउज़र में आवाज़ पहचान समर्थित नहीं है"
      );
      return;
    }
    
    setVoiceModalOpen(true);
    // Start listening after modal opens
    setTimeout(() => {
      startListening();
    }, 300);
  };

  const handleVoiceModalClose = () => {
    stopListening();
    setVoiceModalOpen(false);
  };

  const handleBack = () => {
    setCurrentScreen("home");
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "hi" : "en");
    toast.success(
      language === "en"
        ? "भाषा हिंदी में बदली गई"
        : "Language changed to English"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      {/* Toaster for notifications */}
      <Toaster position="top-center" />
      
      {/* Header */}
      <Header
        showBack={currentScreen === "checklist"}
        onBack={handleBack}
        onLanguageToggle={toggleLanguage}
        currentLanguage={language}
      />

      {/* Main Content */}
      <main className="relative">
        {currentScreen === "home" ? (
          <DocumentListerHome
            onSearch={handleSearch}
            onVoiceSearch={handleVoiceSearch}
            language={language}
          />
        ) : (
          <DocumentChecklist 
            taskName={selectedTask} 
            language={language}
          />
        )}
      </main>

      {/* AI Help Panel - Only show on checklist screen */}
      {currentScreen === "checklist" && <AIHelpPanel language={language} />}

      {/* Voice Modal */}
      <VoiceModal
        isOpen={voiceModalOpen}
        onClose={handleVoiceModalClose}
        isListening={isListening}
        language={language}
      />
    </div>
  );
}