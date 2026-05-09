import { Heart, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuestionScreenProps {
  level: number;
  question: Question;
  lives: number;
  score: number;
  onAnswer: (answerIndex: number) => void;
  selectedAnswer: number | null;
  isCorrect: boolean | null;
  totalQuestions: number;
}

export default function QuestionScreen({
  level,
  question,
  lives,
  score,
  onAnswer,
  selectedAnswer,
  isCorrect,
  totalQuestions,
}: QuestionScreenProps) {
  const progress = ((level - 1) / totalQuestions) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="sticky top-0 bg-white border-b-2 border-[#E5E5E5] z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <button className="w-8 h-8 flex items-center justify-center text-[#AFAFAF] hover:text-[#3C3C3C]">
              <X className="w-6 h-6" strokeWidth={3} />
            </button>
            <div className="flex items-center gap-2">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: i < lives ? 1 : 0.8 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Heart
                    className={`w-7 h-7 ${
                      i < lives ? "fill-[#FF4B4B] text-[#FF4B4B]" : "text-[#E5E5E5]"
                    }`}
                    strokeWidth={2}
                  />
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative h-4 bg-[#E5E5E5] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute h-full bg-[#58CC02] rounded-full"
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          <motion.div
            key={level}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="text-3xl text-[#3C3C3C] mb-12 leading-snug" style={{ fontWeight: 700 }}>
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                let buttonClass = "bg-white border-2 border-[#E5E5E5] hover:border-[#DBDBDB]";
                let textClass = "text-[#3C3C3C]";

                if (selectedAnswer === index) {
                  if (isCorrect === true) {
                    buttonClass = "bg-[#D7FFB8] border-2 border-[#58CC02]";
                  } else if (isCorrect === false) {
                    buttonClass = "bg-[#FFDFE0] border-2 border-[#FF4B4B]";
                  }
                } else if (selectedAnswer !== null && index === question.correctAnswer) {
                  buttonClass = "bg-[#D7FFB8] border-2 border-[#58CC02]";
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                    onClick={() => onAnswer(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-200 ${buttonClass} disabled:cursor-not-allowed shadow-sm`}
                    style={{ borderBottomWidth: "4px" }}
                  >
                    <span className={`text-lg ${textClass}`} style={{ fontWeight: 600 }}>
                      {option}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isCorrect !== null && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className={`fixed bottom-0 left-0 right-0 ${
              isCorrect ? "bg-[#58CC02]" : "bg-[#FF4B4B]"
            } text-white p-8 shadow-2xl`}
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl mb-2" style={{ fontWeight: 800 }}>
                    {isCorrect ? "¡Increíble!" : "Respuesta incorrecta"}
                  </div>
                  {!isCorrect && (
                    <div className="text-lg opacity-90">
                      La respuesta correcta era: {question.options[question.correctAnswer]}
                    </div>
                  )}
                </div>
                {isCorrect && (
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                    className="text-6xl"
                  >
                    🎉
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
