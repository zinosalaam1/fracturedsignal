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

export function Room1({ answer, updateAnswer, completeRoom, isCompleted }: RoomProps) {
  const [input, setInput] = useState(answer);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    if (input.trim() === '6') {
      setFeedback('✓ STORED');
      updateAnswer('room1', input.trim());
      completeRoom(1);
    } else if (input.trim() === '13') {
      setFeedback('⚠️ Prime numbers are already complete. Re-read the instruction.');
    } else {
      setFeedback('✗ INCORRECT');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-red-500 font-mono">🟥 ROOM 1</div>
          <h2 className="text-4xl font-mono text-red-400">THE UNFINISHED SEQUENCE</h2>
        </div>

        <div className="bg-black/50 border border-red-900/50 p-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="text-6xl font-mono text-white tracking-wider">
              2, 3, 5, 7, 11, __
            </div>
          </div>

          <div className="border-t border-red-900/30 pt-6">
            <div className="bg-red-950/20 border border-red-800 p-4 text-center">
              <p className="text-red-300 font-mono text-sm">
                "Do not complete what is already complete."
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Enter your answer..."
              className="w-full bg-black/70 border border-red-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-red-500"
              disabled={isCompleted}
            />
            <button
              onClick={handleSubmit}
              disabled={isCompleted}
              className="w-full px-6 py-3 bg-red-950/30 text-red-400 border border-red-700 hover:bg-red-950/50 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed"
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
              className="text-center text-xs text-gray-600 font-mono pt-4 border-t border-red-900/30"
            >
              <p>✓ Answer stored: {answer}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}