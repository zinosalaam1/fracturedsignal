import { useState } from 'react';
import { Room1 } from '@/app/components/Room1';
import { Room2 } from '@/app/components/Room2';
import { Room3 } from '@/app/components/Room3';
import { Room4 } from '@/app/components/Room4';
import { Room5 } from '@/app/components/Room5';
import { Room6 } from '@/app/components/Room6';
import { IntroScreen } from '@/app/components/IntroScreen';

export type RoomAnswers = {
  room1: string;
  room2: string;
  room3: string;
  room4: string;
  room5: string;
  room6: string;
};

export default function App() {
  const [currentRoom, setCurrentRoom] = useState<number>(0);
  const [username, setUsername] = useState<string>('');
  const [answers, setAnswers] = useState<RoomAnswers>({
    room1: '',
    room2: '',
    room3: '',
    room4: '',
    room5: '',
    room6: '',
  });
  const [completedRooms, setCompletedRooms] = useState<Set<number>>(new Set());
  const [gameComplete, setGameComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const updateAnswer = (room: keyof RoomAnswers, answer: string) => {
    setAnswers((prev) => ({ ...prev, [room]: answer }));
  };

  const completeRoom = (roomNumber: number) => {
    setCompletedRooms((prev) => new Set(prev).add(roomNumber));
    // Auto-advance to next room
    setIsTransitioning(true);
    setTimeout(() => {
      if (roomNumber < 6) {
        setCurrentRoom(roomNumber + 1);
      }
      setIsTransitioning(false);
    }, 1500);
  };

  const goToRoom = (roomNumber: number) => {
    setCurrentRoom(roomNumber);
  };

  const completeGame = () => {
    setGameComplete(true);
  };

  const startGame = (name: string) => {
    setUsername(name);
    setCurrentRoom(1);
  };

  if (gameComplete) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="text-center space-y-6 max-w-2xl">
          <div className="text-6xl font-mono text-green-500 animate-pulse">
            ✓ SIGNAL RESTORED
          </div>
          <div className="text-2xl text-green-400 font-mono">
            BROADCAST COMPLETE
          </div>
          <div className="text-xl text-green-500 font-mono mt-4">
            OPERATOR: {username}
          </div>
          <div className="text-gray-500 text-sm font-mono space-y-2 mt-8">
            <p>You navigated the fractured signal.</p>
            <p>You understood that nothing is solved where it is given.</p>
            <p>You reassembled meaning from decay.</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-8 px-6 py-3 bg-green-900/30 text-green-400 border border-green-500 hover:bg-green-900/50 transition-colors font-mono"
          >
            RESET SIMULATION
          </button>
        </div>
      </div>
    );
  }

  if (currentRoom === 0) {
    return <IntroScreen onStart={startGame} />;
  }

  const roomComponents = [
    null, // 0 is intro
    <Room1
      key="room1"
      answer={answers.room1}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(1)}
    />,
    <Room2
      key="room2"
      answer={answers.room2}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(2)}
    />,
    <Room3
      key="room3"
      answer={answers.room3}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(3)}
    />,
    <Room4
      key="room4"
      answer={answers.room4}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(4)}
    />,
    <Room5
      key="room5"
      answer={answers.room5}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(5)}
    />,
    <Room6
      key="room6"
      answers={answers}
      updateAnswer={updateAnswer}
      completeRoom={completeRoom}
      goToRoom={goToRoom}
      isCompleted={completedRooms.has(6)}
      completeGame={completeGame}
    />,
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {roomComponents[currentRoom]}
      
      {/* Navigation footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/90 border-t border-gray-800 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => goToRoom(num)}
                className={`w-10 h-10 font-mono text-sm border transition-all ${
                  currentRoom === num
                    ? 'bg-cyan-500/30 border-cyan-500 text-cyan-300'
                    : completedRooms.has(num)
                    ? 'bg-green-900/30 border-green-700 text-green-500'
                    : 'bg-gray-900/50 border-gray-700 text-gray-500 hover:border-gray-500'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
          <div className="text-xs text-gray-500 font-mono">
            ROOM {currentRoom}/6 | COMPLETED: {completedRooms.size}/6
          </div>
        </div>
      </div>
    </div>
  );
}