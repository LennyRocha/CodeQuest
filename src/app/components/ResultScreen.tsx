import { Trophy, Star, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import confetti from "canvas-confetti";

interface ResultScreenProps {
  isVictory: boolean;
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

export default function ResultScreen({
  isVictory,
  score,
  totalQuestions,
  onPlayAgain,
}: ResultScreenProps) {
  const percentage = (score / (totalQuestions * 10)) * 100;
  const correctAnswers = score / 10;

  useEffect(() => {
    if (isVictory) {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#58CC02', '#FFD900', '#FF9600', '#1CB0F6']
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#58CC02', '#FFD900', '#FF9600', '#1CB0F6']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isVictory]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          {isVictory ? (
            <div className="relative">
              <div className="w-40 h-40 bg-gradient-to-br from-[#FFD900] to-[#FF9600] rounded-full flex items-center justify-center shadow-2xl">
                <Trophy className="w-24 h-24 text-white" strokeWidth={2} />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-[#58CC02] rounded-full flex items-center justify-center text-4xl"
              >
                ⭐
              </motion.div>
            </div>
          ) : (
            <div className="w-40 h-40 bg-gradient-to-br from-[#FF9600] to-[#FF7800] rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-7xl">😅</div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-5xl text-[#3C3C3C] mb-4" style={{ fontWeight: 800 }}>
            {isVictory ? "¡Lección completada!" : "¡Sigue practicando!"}
          </h1>
          <p className="text-xl text-[#777777] mb-12">
            {isVictory
              ? "¡Excelente trabajo! Dominas estos conceptos"
              : "Cada intento te acerca más al éxito"}
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-[#FFF4E5] rounded-2xl p-6"
          >
            <div className="text-[#FF9600] mb-2">
              <Star className="w-8 h-8 mx-auto fill-current" />
            </div>
            <div className="text-3xl text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>
              {score}
            </div>
            <div className="text-sm text-[#777777]">Puntos totales</div>
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-[#E6F7FF] rounded-2xl p-6"
          >
            <div className="text-[#1CB0F6] mb-2">
              <Trophy className="w-8 h-8 mx-auto" />
            </div>
            <div className="text-3xl text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>
              {correctAnswers}/{totalQuestions}
            </div>
            <div className="text-sm text-[#777777]">Correctas</div>
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-[#D7FFB8] rounded-2xl p-6"
          >
            <div className="text-[#58CC02] mb-2">
              <TrendingUp className="w-8 h-8 mx-auto" />
            </div>
            <div className="text-3xl text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>
              {Math.round(percentage)}%
            </div>
            <div className="text-sm text-[#777777]">Precisión</div>
          </motion.div>
        </div>

        {isVictory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-[#58CC02] to-[#46A302] rounded-2xl p-8 mb-8 text-white"
          >
            <div className="text-6xl mb-3">🎉</div>
            <div className="text-2xl mb-2" style={{ fontWeight: 700 }}>¡Logro desbloqueado!</div>
            <div className="text-lg opacity-90">Maestro de Programación Básica</div>
          </motion.div>
        )}

        {!isVictory && percentage >= 50 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-[#FFF4E5] rounded-2xl p-6 mb-8"
          >
            <div className="text-4xl mb-2">💪</div>
            <div className="text-lg text-[#3C3C3C]" style={{ fontWeight: 600 }}>
              ¡Vas por buen camino! Sigue así
            </div>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onPlayAgain}
          className="w-full bg-[#58CC02] text-white py-5 rounded-2xl text-xl shadow-lg"
          style={{ fontWeight: 700, border: "2px solid rgba(0,0,0,0.1)", borderBottomWidth: "4px" }}
        >
          PRACTICAR DE NUEVO
        </motion.button>
      </div>
    </div>
  );
}
