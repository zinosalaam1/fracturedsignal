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

export function Room5({ answer, updateAnswer, completeRoom, goToRoom, isCompleted }: RoomProps) {
  const [input, setInput] = useState(answer);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    const normalized = input.trim().toUpperCase();
    if (normalized === 'LIE') {
      setFeedback('✓ STORED');
      updateAnswer('room5', normalized);
      completeRoom(5);
    } else if (normalized === 'TRUE' || normalized === 'FALSE') {
      setFeedback('⚠️ Room 2 told us to answer the unasked question. That is still valid.');
    } else if (normalized === 'S' || normalized === 'STEEL') {
      setFeedback('⚠️ Close, but what is Room 5 itself doing?');
    } else {
      setFeedback('✗ INCORRECT');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-orange-500 font-mono">🟧 ROOM 5</div>
          <h2 className="text-4xl font-mono text-orange-400">THE TRUE LIE</h2>
        </div>

        <div className="bg-black/50 border border-orange-900/50 p-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="bg-black border border-orange-700 p-8">
              <p className="text-3xl font-mono text-orange-300">
                "Everything in Room 2 was false."
              </p>
            </div>
          </div>

          <div className="border-t border-orange-900/30 pt-6 space-y-4">
            <div className="bg-orange-950/20 border border-orange-800 p-4 space-y-2">
              <p className="text-orange-300 font-mono text-sm text-center">
                Room 2 answer was: <span className="text-white">F (feathers)</span>
              </p>
              <button
                onClick={() => goToRoom(2)}
                className="w-full text-xs text-orange-600 hover:text-orange-500 font-mono"
              >
                [REVISIT ROOM 2]
              </button>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="What is this room doing?"
              className="w-full bg-black/70 border border-orange-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-orange-500"
              disabled={isCompleted}
            />
            <button
              onClick={handleSubmit}
              disabled={isCompleted}
              className="w-full px-6 py-3 bg-orange-950/30 text-orange-400 border border-orange-700 hover:bg-orange-950/50 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed"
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
              className="text-center text-xs text-gray-600 font-mono pt-4 border-t border-orange-900/30"
            >
              <p>✓ Answer stored: {answer}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}