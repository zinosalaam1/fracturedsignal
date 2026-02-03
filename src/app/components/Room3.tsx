import { useState } from 'react';
import { motion } from 'motion/react';
import { RoomAnswers } from '@/app/App';

interface RoomProps {
  answer: string;
  updateAnswer: (room: keyof RoomAnswers, answer: string) => void;
  completeRoom: (roomNumber: number) => void;
  goToRoom: (roomNumber: number) => void;
  isCompleted: boolean;
}

export function Room3({ answer, updateAnswer, completeRoom, isCompleted }: RoomProps) {
  const [input, setInput] = useState(answer);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    const normalized = input.trim().toUpperCase();
    if (normalized === 'STANDUNDER') {
      setFeedback('✓ STORED');
      updateAnswer('room3', normalized);
      completeRoom(3);
    } else if (normalized === 'UNDERSTAND' || normalized === 'UNDER STAND') {
      setFeedback('⚠️ Too literal. Break it CORRECTLY.');
    } else {
      setFeedback('✗ INCORRECT');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-green-500 font-mono">🟩 ROOM 3</div>
          <h2 className="text-4xl font-mono text-green-400">THE SPLIT WORD</h2>
        </div>

        <div className="bg-black/50 border border-green-900/50 p-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="text-6xl font-mono text-white tracking-wider">
              UNDERSTAND
            </div>
          </div>

          <div className="border-t border-green-900/30 pt-6">
            <div className="bg-green-950/20 border border-green-800 p-4 text-center">
              <p className="text-green-300 font-mono text-sm">
                "Break it correctly."
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Enter the split word..."
              className="w-full bg-black/70 border border-green-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-green-500"
              disabled={isCompleted}
            />
            <button
              onClick={handleSubmit}
              disabled={isCompleted}
              className="w-full px-6 py-3 bg-green-950/30 text-green-400 border border-green-700 hover:bg-green-950/50 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCompleted ? '✓ ANSWER STORED' : 'SUBMIT'}
            </button>
            {feedback && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-center font-mono text-sm ${
                  feedback.includes('✓') ? 'text-green-400' : 'text-yellow-400'
                }`}
              >
                {feedback}
              </motion.div>
            )}
          </div>

          {isCompleted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xs text-gray-600 font-mono pt-4 border-t border-green-900/30"
            >
              <p>✓ Answer stored: {answer}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}