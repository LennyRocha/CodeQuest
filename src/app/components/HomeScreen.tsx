import { Code2, Zap, Target, Award } from "lucide-react";
import { motion } from "motion/react";

interface HomeScreenProps {
  onStart: () => void;
}

export default function HomeScreen({ onStart }: HomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
              className="relative"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-[#58CC02] to-[#46A302] rounded-3xl flex items-center justify-center shadow-2xl transform rotate-12">
                <Code2 className="w-16 h-16 text-white" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#FF9600] rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
            </motion.div>
          </div>

          <h1 className="text-6xl mb-3 text-[#3C3C3C] tracking-tight" style={{ fontWeight: 800 }}>
            CodeQuest
          </h1>
          <p className="text-xl text-[#777777]">
            Aprende programación jugando
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-[#CE82FF] to-[#B76EF6] rounded-2xl p-6 text-white text-center"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Target className="w-7 h-7" />
            </div>
            <div className="text-3xl mb-1" style={{ fontWeight: 700 }}>10</div>
            <div className="text-sm opacity-90">Preguntas</div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-[#FF9600] to-[#FF7800] rounded-2xl p-6 text-white text-center"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Zap className="w-7 h-7 fill-white" />
            </div>
            <div className="text-3xl mb-1" style={{ fontWeight: 700 }}>3</div>
            <div className="text-sm opacity-90">Vidas</div>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-[#1CB0F6] to-[#1899D6] rounded-2xl p-6 text-white text-center"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Award className="w-7 h-7" />
            </div>
            <div className="text-3xl mb-1" style={{ fontWeight: 700 }}>100</div>
            <div className="text-sm opacity-90">Puntos máx.</div>
          </motion.div>
        </div>

        <div className="bg-[#F7F7F7] rounded-3xl p-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#58CC02] rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ fontWeight: 700 }}>
                ✓
              </div>
              <div>
                <div className="text-lg text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>Variables y tipos de datos</div>
                <div className="text-[#777777]">Declara y usa variables correctamente</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#58CC02] rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ fontWeight: 700 }}>
                ✓
              </div>
              <div>
                <div className="text-lg text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>Estructuras de control</div>
                <div className="text-[#777777]">If, switch, while y for loops</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#58CC02] rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ fontWeight: 700 }}>
                ✓
              </div>
              <div>
                <div className="text-lg text-[#3C3C3C] mb-1" style={{ fontWeight: 700 }}>Funciones básicas</div>
                <div className="text-[#777777]">Crea y utiliza funciones</div>
              </div>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="w-full bg-[#58CC02] text-white py-5 rounded-2xl text-xl shadow-lg hover:shadow-xl transition-shadow"
          style={{ fontWeight: 700, border: "2px solid rgba(0,0,0,0.1)", borderBottomWidth: "4px" }}
        >
          EMPEZAR
        </motion.button>
      </div>
    </div>
  );
}
