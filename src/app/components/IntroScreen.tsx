import { motion } from 'motion/react';
import { useState } from 'react';

interface IntroScreenProps {
  onStart: (username: string) => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  const [username, setUsername] = useState('');

  const handleStart = () => {
    if (username.trim()) {
      onStart(username.trim());
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center space-y-8 max-w-3xl"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="space-y-4"
        >
          <div className="text-xs text-gray-600 font-mono">
            🧩 TOUR ARCADE PRESENTS
          </div>
          <h1 className="text-6xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-cyan-500 to-green-500">
            THE FRACTURED SIGNAL
          </h1>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="space-y-6 text-gray-400 font-mono text-sm"
        >
          <div className="border border-red-900 bg-red-950/20 p-6 space-y-3">
            <div className="text-red-400 font-bold">⚠️ CORE RULE</div>
            <p className="text-red-300">
              Nothing is solved where it is given.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-cyan-500">THEME: Information decay, cross-room logic, delayed meaning</p>
            <p>There are 6 rooms.</p>
            <p>Every room gives you a piece of information that is actually used somewhere else.</p>
            <p className="text-yellow-500 pt-2">
              If you try solving rooms independently → guaranteed failure.
            </p>
          </div>

          <div className="border border-gray-800 bg-gray-950/50 p-4 text-xs space-y-1">
            <p className="text-gray-500">• Information mutates meaning</p>
            <p className="text-gray-500">• Some data must be reversed</p>
            <p className="text-gray-500">• Some must be converted</p>
            <p className="text-gray-500">• Some must be ignored</p>
            <p className="text-gray-500">• There is no linear solving</p>
            <p className="text-red-400">• You must hold all 6 rooms in memory</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="space-y-4 pt-4"
        >
          <div className="text-xs text-gray-600 font-mono mb-2">
            ENTER OPERATOR NAME
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            placeholder="OPERATOR_ID"
            className="w-full max-w-md mx-auto block bg-black/70 border border-cyan-700 text-cyan-400 px-4 py-3 font-mono text-center focus:outline-none focus:border-cyan-500 placeholder:text-cyan-900"
            maxLength={20}
          />
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={handleStart}
          disabled={!username.trim()}
          className="px-8 py-4 bg-cyan-950/30 text-cyan-400 border border-cyan-700 hover:bg-cyan-950/50 hover:border-cyan-500 transition-all font-mono text-lg group disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="group-hover:text-cyan-300">ENTER THE SIGNAL</span>
        </motion.button>
      </motion.div>
    </div>
  );
}