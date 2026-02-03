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

export function Room2({ answer, updateAnswer, completeRoom, isCompleted }: RoomProps) {
  const [selected, setSelected] = useState(answer);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (choice: string) => {
    setSelected(choice);
    if (choice === 'F') {
      setFeedback('✓ STORED');
      updateAnswer('room2', choice);
      completeRoom(2);
    } else {
      setFeedback('⚠️ Answer the question that was NOT asked.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-blue-500 font-mono">🟦 ROOM 2</div>
          <h2 className="text-4xl font-mono text-blue-400">THE WRONG QUESTION</h2>
        </div>

        <div className="bg-black/50 border border-blue-900/50 p-8 space-y-6">
          <div className="text-center space-y-4">
            <p className="text-2xl font-mono text-white">What is heavier:</p>
            <div className="space-y-3">
              <button
                onClick={() => handleSubmit('S')}
                disabled={isCompleted}
                className={`block w-full px-6 py-4 border font-mono text-lg transition-all ${
                  selected === 'S'
                    ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                    : 'bg-gray-900/50 border-gray-700 text-gray-400 hover:border-gray-500'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                A) Steel
              </button>
              <button
                onClick={() => handleSubmit('F')}
                disabled={isCompleted}
                className={`block w-full px-6 py-4 border font-mono text-lg transition-all ${
                  selected === 'F'
                    ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                    : 'bg-gray-900/50 border-gray-700 text-gray-400 hover:border-gray-500'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                B) Feathers
              </button>
            </div>
          </div>

          <div className="border-t border-blue-900/30 pt-6">
            <div className="bg-blue-950/20 border border-blue-800 p-4 text-center">
              <p className="text-blue-300 font-mono text-sm">
                "Answer the question that was not asked."
              </p>
            </div>
          </div>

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

          {isCompleted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xs text-gray-600 font-mono pt-4 border-t border-blue-900/30"
            >
              <p>✓ Answer stored: {answer}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}