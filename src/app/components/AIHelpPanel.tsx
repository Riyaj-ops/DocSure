import { useState } from "react";
import { Bot, X, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Language, getTranslation } from "../utils/translations";

interface AIHelpPanelProps {
  language: Language;
  currentDocuments?: string[];
}

interface Message {
  type: "user" | "ai";
  text: string;
}

export function AIHelpPanel({ language, currentDocuments = [] }: AIHelpPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  
  const t = (key: any) => getTranslation(language, key);

  const prompts = [
    t("aiPrompt1"),
    t("aiPrompt2"),
    t("aiPrompt3"),
  ];

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for Hindi keywords
    const isHindi = language === "hi";
    
    // Response for "why needed" / "क्यों ज़रूरी"
    if (
      lowerMessage.includes("why") || 
      lowerMessage.includes("required") ||
      lowerMessage.includes("क्यों") ||
      lowerMessage.includes("ज़रूरी") ||
      lowerMessage.includes("जरूरी")
    ) {
      return isHindi
        ? "हर दस्तावेज़ एक महत्वपूर्ण उद्देश्य पूरा करता है:\n\n• आधार कार्ड - आपकी पहचान साबित करता है\n• मार्कशीट - आपकी शिक्षा दर्शाती है\n• आय प्रमाण - बैंक को यह जानने में मदद करता है कि आप ऋण चुका सकते हैं\n• पता प्रमाण - आपका घर का पता सत्यापित करता है\n\nये सभी दस्तावेज़ आपकी सुरक्षा के लिए हैं!"
        : "Each document serves an important purpose:\n\n• Aadhaar Card - Proves your identity\n• Mark Sheets - Shows your education\n• Income Proof - Helps bank know you can repay\n• Address Proof - Verifies your home address\n\nAll these documents are for your safety!";
    }
    
    // Response for "don't have" / "नहीं है"
    if (
      lowerMessage.includes("don't have") || 
      lowerMessage.includes("do not have") ||
      lowerMessage.includes("नहीं है") ||
      lowerMessage.includes("नहीं")
    ) {
      return isHindi
        ? "अगर किसी दस्तावेज़ की कमी है तो चिंता न करें!\n\n✓ आधार के बदले: वोटर ID या पासपोर्ट\n✓ आय प्रमाण के बदले: बैंक स्टेटमेंट या राशन कार्ड\n✓ पता प्रमाण के बदले: बिजली बिल या किराया रसीद\n\nबैंक या कार्यालय में पूछें कि कौन से विकल्प स्वीकार किए जाते हैं।"
        : "Don't worry if a document is missing!\n\n✓ Instead of Aadhaar: Voter ID or Passport\n✓ Instead of Income Proof: Bank Statement or Ration Card\n✓ Instead of Address Proof: Electricity Bill or Rent Receipt\n\nAsk the bank or office which alternatives are accepted.";
    }
    
    // Response for "Aadhaar enough" / "आधार काफी"
    if (
      lowerMessage.includes("aadhaar") || 
      lowerMessage.includes("aadhar") ||
      lowerMessage.includes("enough") ||
      lowerMessage.includes("आधार") ||
      lowerMessage.includes("काफी")
    ) {
      return isHindi
        ? "आधार कार्ड बहुत महत्वपूर्ण है, लेकिन आमतौर पर केवल आधार काफी नहीं है।\n\nअधिकांश सरकारी और बैंक कार्यों के लिए आपको चाहिए:\n• आधार कार्ड (पहचान के लिए)\n• + एक और दस्तावेज़ (जैसे पैन, मार्कशीट, या आय प्रमाण)\n\nयह दोहरी जांच आपको धोखाधड़ी से बचाती है।"
        : "Aadhaar Card is very important, but usually Aadhaar alone is not enough.\n\nFor most government and bank tasks, you need:\n• Aadhaar Card (for identity)\n• + One more document (like PAN, Mark Sheet, or Income Proof)\n\nThis double-check protects you from fraud.";
    }
    
    // Response for safety/fraud
    if (
      lowerMessage.includes("safe") || 
      lowerMessage.includes("fraud") ||
      lowerMessage.includes("scam") ||
      lowerMessage.includes("सुरक्षित") ||
      lowerMessage.includes("धोखा") ||
      lowerMessage.includes("धोखाधड़ी")
    ) {
      return isHindi
        ? "सुरक्षा के लिए याद रखें:\n\n❌ कभी भी किसी को अपना आधार OTP न दें\n❌ आवेदन से पहले नकद न दें\n❌ एजेंटों को मूल दस्तावेज़ न दें\n\n✅ हमेशा सीधे बैंक/सरकारी कार्यालय जाएं\n✅ केवल फोटोकॉपी जमा करें\n✅ अपने दस्तावेज़ों की प्रतियां रखें"
        : "Remember for safety:\n\n❌ Never give your Aadhaar OTP to anyone\n❌ Don't pay cash before application\n❌ Don't give original documents to agents\n\n✅ Always go directly to bank/government office\n✅ Submit only photocopies\n✅ Keep copies of your documents";
    }
    
    // Default response
    return isHindi
      ? "मैं आपकी मदद के लिए यहां हूं! 😊\n\nआप मुझसे पूछ सकते हैं:\n• किसी दस्तावेज़ के बारे में\n• विकल्प के बारे में\n• सुरक्षा सलाह के बारे में\n\nकोई भी सवाल पूछें, मैं सरल भाषा में समझाऊंगा।"
      : "I'm here to help you! 😊\n\nYou can ask me about:\n• Any document\n• Alternatives\n• Safety advice\n\nAsk any question, I'll explain in simple language.";
  };

  const handlePromptClick = (prompt: string) => {
    const userMsg: Message = { type: "user", text: prompt };
    const aiResponse = getAIResponse(prompt);
    const aiMsg: Message = { type: "ai", text: aiResponse };
    
    setMessages([userMsg, aiMsg]);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    const userMsg: Message = { type: "user", text: inputValue };
    const aiResponse = getAIResponse(inputValue);
    const aiMsg: Message = { type: "ai", text: aiResponse };
    
    setMessages([...messages, userMsg, aiMsg]);
    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const resetConversation = () => {
    setMessages([]);
  };

  return (
    <>
      {/* Floating AI Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-4 w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 border-4 border-white"
        >
          <Bot className="w-8 h-8 text-white" />
        </button>
      )}

      {/* AI Help Panel */}
      {isOpen && (
        <div className="fixed bottom-8 left-4 right-4 bg-white rounded-3xl shadow-2xl border-4 border-orange-200 max-w-md mx-auto z-50 max-h-[600px] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b-2 border-orange-100 bg-gradient-to-r from-amber-50 to-orange-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{t("aiAssistant")}</h3>
                <p className="text-sm text-gray-600">{t("aiHelp")}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                resetConversation();
              }}
              className="w-10 h-10 rounded-full hover:bg-orange-100 flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 ? (
              <>
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">🤝</div>
                  <p className="text-base text-gray-700 font-medium">
                    {language === "hi" 
                      ? "मैं आपके सवालों का जवाब देने के लिए यहाँ हूँ।"
                      : "I'm here to answer your questions."
                    }
                  </p>
                </div>
                <div className="space-y-2">
                  {prompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handlePromptClick(prompt)}
                      className="w-full text-left px-4 py-3 bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 rounded-2xl text-base font-medium text-gray-900 transition-colors border-2 border-orange-200 shadow-sm"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`${
                      msg.type === "user"
                        ? "ml-auto bg-orange-500 text-white"
                        : "mr-auto bg-green-50 text-gray-900 border-2 border-green-200"
                    } max-w-[85%] rounded-2xl p-4 shadow-sm`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line font-medium">
                      {msg.text}
                    </p>
                  </div>
                ))}
                <button
                  onClick={resetConversation}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium mx-auto block mt-2"
                >
                  {language === "hi" ? "नया सवाल पूछें" : "Ask new question"}
                </button>
              </>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t-2 border-orange-100 bg-gradient-to-r from-amber-50 to-orange-50">
            <div className="relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t("aiPlaceholder")}
                className="w-full px-4 py-3 pr-14 border-2 border-orange-300 rounded-2xl text-base focus:outline-none focus:border-orange-500 bg-white shadow-sm"
              />
              <button
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center hover:from-orange-600 hover:to-amber-600 transition-colors shadow-md"
              >
                <Send className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
