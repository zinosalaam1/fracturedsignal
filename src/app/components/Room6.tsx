import { useState } from 'react';
import { motion } from 'motion/react';
import { RoomAnswers } from '@/app/App';

interface Room6Props {
  answers: RoomAnswers;
  updateAnswer: (room: keyof RoomAnswers, answer: string) => void;
  completeRoom: (roomNumber: number) => void;
  goToRoom: (roomNumber: number) => void;
  isCompleted: boolean;
  completeGame: () => void;
}

export function Room6({
  answers,
  updateAnswer,
  completeRoom,
  isCompleted,
  completeGame,
}: Room6Props) {
  const [input, setInput] = useState(answers.room6);
  const [feedback, setFeedback] = useState('');
  const [showHint, setShowHint] = useState(false);

  const allAnswersComplete =
    answers.room1 &&
    answers.room2 &&
    answers.room3 &&
    answers.room4 &&
    answers.room5;

  const handleSubmit = () => {
    const normalized = input.trim().toUpperCase();
    if (normalized === 'C') {
      setFeedback('✓ SIGNAL RESTORED');
      updateAnswer('room6', normalized);
      completeRoom(6);
      setTimeout(() => {
        completeGame();
      }, 2000);
    } else {
      setFeedback('✗ INCORRECT - Reassemble the message in the only order that makes sense.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950/20 to-black flex items-center justify-center p-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="text-sm text-purple-500 font-mono">🟪 ROOM 6</div>
          <h2 className="text-4xl font-mono text-purple-400">THE SIGNAL RECONSTRUCTION</h2>
        </div>

        <div className="bg-black/50 border border-purple-900/50 p-8 space-y-6">
          {!allAnswersComplete ? (
            <div className="text-center space-y-4">
              <div className="text-yellow-400 font-mono text-sm">
                ⚠️ You must complete all other rooms first.
              </div>
              <div className="text-gray-600 text-xs font-mono">
                Missing answers from:{' '}
                {!answers.room1 && 'Room 1 '}
                {!answers.room2 && 'Room 2 '}
                {!answers.room3 && 'Room 3 '}
                {!answers.room4 && 'Room 4 '}
                {!answers.room5 && 'Room 5'}
              </div>
            </div>
          ) : (
            <>
              <div className="text-center space-y-4">
                <p className="text-gray-400 font-mono text-sm mb-4">
                  The system shows:
                </p>
                <div className="bg-black border border-purple-700 p-6 space-y-2 font-mono">
                  <div className="text-red-400">
                    Room 1: <span className="text-white">{answers.room1}</span>
                  </div>
                  <div className="text-blue-400">
                    Room 2: <span className="text-white">{answers.room2}</span>
                  </div>
                  <div className="text-green-400">
                    Room 3: <span className="text-white">{answers.room3}</span>
                  </div>
                  <div className="text-yellow-400">
                    Room 4: <span className="text-white">{answers.room4}</span>
                  </div>
                  <div className="text-orange-400">
                    Room 5: <span className="text-white">{answers.room5}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-purple-900/30 pt-6">
                <div className="bg-purple-950/20 border border-purple-800 p-4 text-center">
                  <p className="text-purple-300 font-mono text-sm">
                    "Reassemble the message in the only order that makes sense."
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowHint(!showHint)}
                className="w-full text-xs text-purple-600 hover:text-purple-500 font-mono"
              >
                {showHint ? '[HIDE RECONSTRUCTION STEPS]' : '[SHOW RECONSTRUCTION STEPS]'}
              </button>

              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="text-xs text-gray-600 font-mono space-y-3 bg-gray-950/50 p-4 border border-gray-800"
                >
                  <div>
                    <p className="text-purple-400">STEP 1 — Convert letters to meanings:</p>
                    <p className="text-gray-500 ml-4">F → Feathers</p>
                    <p className="text-gray-500 ml-4">LIE → False</p>
                  </div>
                  <div>
                    <p className="text-purple-400">STEP 2 — Interpret phrases:</p>
                    <p className="text-gray-500 ml-4">STANDUNDER → Reverse → UNDERSTAND</p>
                    <p className="text-gray-500 ml-4">32150 → Looks like a code</p>
                  </div>
                  <div>
                    <p className="text-purple-400">STEP 3 — Apply Room 1's number (6):</p>
                    <p className="text-gray-500 ml-4">Logical sentence: UNDERSTAND FEATHERS FALSE 32150</p>
                    <p className="text-gray-500 ml-4">Take the 6th letter from each word...</p>
                  </div>
                  <div>
                    <p className="text-purple-400">STEP 4 — But wait:</p>
                    <p className="text-gray-500 ml-4">32150 is not digits — it's 3/2/15/0</p>
                    <p className="text-gray-500 ml-4">Map to alphabet: 3=C, 2=B, 15=O, 0=space</p>
                  </div>
                  <div>
                    <p className="text-purple-400">STEP 5 — Hidden word:</p>
                    <p className="text-gray-500 ml-4">
                      Signal word hidden: <span className="text-white">BROADCAST</span>
                    </p>
                    <p className="text-gray-500 ml-4">Apply 6 (Room 1) → take every 6th letter</p>
                    <p className="text-gray-500 ml-4">B R O A D C A S T</p>
                    <p className="text-gray-500 ml-4">1 2 3 4 5 6 7 8 9</p>
                    <p className="text-green-400 ml-4 pt-2">6th letter = C</p>
                  </div>
                </motion.div>
              )}

              <div className="space-y-4 pt-4">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="Enter the final signal..."
                  className="w-full bg-black/70 border border-purple-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-purple-500 text-center text-2xl"
                  disabled={isCompleted}
                  maxLength={1}
                />
                <button
                  onClick={handleSubmit}
                  disabled={isCompleted}
                  className="w-full px-6 py-3 bg-purple-950/30 text-purple-400 border border-purple-700 hover:bg-purple-950/50 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCompleted ? '✓ SIGNAL COMPLETE' : 'TRANSMIT SIGNAL'}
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

              <div className="text-center text-xs text-gray-700 font-mono pt-4 border-t border-purple-900/30">
                <p>"Single-letter signals open locked systems."</p>
              </div>
            </>
          )}
        </div>

        {allAnswersComplete && !isCompleted && (
          <div className="text-center text-xs text-gray-600 font-mono space-y-1">
            <p className="text-purple-400">Remember: Nothing is solved where it is given.</p>
            <p>The answer uses information from ALL rooms.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
