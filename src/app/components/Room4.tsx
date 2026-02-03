import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { RoomAnswers } from '@/app/App';

interface RoomProps {
  answer: string;
  updateAnswer: (room: keyof RoomAnswers, answer: string) => void;
  completeRoom: (roomNumber: number) => void;
  goToRoom: (roomNumber: number) => void;
  isCompleted: boolean;
}

const numbers = [8, 3, 8, 2, 8, 1, 8, 5, 8, 0];

export function Room4({ answer, updateAnswer, completeRoom, isCompleted }: RoomProps) {
  const [input, setInput] = useState(answer);
  const [feedback, setFeedback] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlashing, setIsFlashing] = useState(true);

  useEffect(() => {
    if (!isFlashing || isCompleted) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % numbers.length);
    }, 200);

    return () => clearInterval(interval);
  }, [isFlashing, isCompleted]);

  const handleSubmit = () => {
    if (input.trim() === '32150') {
      setFeedback('✓ STORED');
      updateAnswer('room4', input.trim());
      completeRoom(4);
      setIsFlashing(false);
    } else if (input.trim() === '83828185') {
      setFeedback('⚠️ Listen. The instruction says to LISTEN. What repeats?');
    } else {
      setFeedback('✗ INCORRECT');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-yellow-500 font-mono">🟨 ROOM 4</div>
          <h2 className="text-4xl font-mono text-yellow-400">THE SILENT NUMBER</h2>
        </div>

        <div className="bg-black/50 border border-yellow-900/50 p-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="bg-black border border-yellow-700 p-12 relative overflow-hidden">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="text-8xl font-mono text-yellow-400"
              >
                {numbers[currentIndex]}
              </motion.div>
              {!isFlashing && (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <div className="text-2xl font-mono text-gray-600">STOPPED</div>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsFlashing(!isFlashing)}
              className="text-xs font-mono text-yellow-600 hover:text-yellow-500"
            >
              {isFlashing ? '[PAUSE FLASHING]' : '[RESUME FLASHING]'}
            </button>
          </div>

          <div className="border-t border-yellow-900/30 pt-6">
            <div className="bg-yellow-950/20 border border-yellow-800 p-4 text-center">
              <p className="text-yellow-300 font-mono text-sm">
                "Listen."
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Enter the silent number..."
              className="w-full bg-black/70 border border-yellow-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-yellow-500"
              disabled={isCompleted}
            />
            <button
              onClick={handleSubmit}
              disabled={isCompleted}
              className="w-full px-6 py-3 bg-yellow-950/30 text-yellow-400 border border-yellow-700 hover:bg-yellow-950/50 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed"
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
              className="text-center text-xs text-gray-600 font-mono pt-4 border-t border-yellow-900/30"
            >
              <p>✓ Answer stored: {answer}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}