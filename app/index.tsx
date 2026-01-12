import React, { useState, useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StartScreen } from '@/components/StartScreen';
import { PlayingScreen } from '@/components/PlayingScreen';
import { FinishedScreen } from '@/components/FinishedScreen';
import { LeaderboardScreen } from '@/components/LeaderboardScreen';
import {
  DIFFICULTY_CONFIG,
  STORAGE_KEY,
  DifficultyKey,
  GameState,
  Question,
  LeaderboardData,
  ScoreEntry,
} from '@/constants/Game';

export default function App() {
  // Stavový management
  const [gameState, setGameState] = useState<GameState>('start');
  const [difficulty, setDifficulty] = useState<DifficultyKey | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardData>({ easy: [], medium: [], hard: [] });
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [personalBest, setPersonalBest] = useState<number | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Načtení žebříčku při startu
  useEffect(() => {
    loadLeaderboard();
  }, []);

  // Časovač
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finishGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [gameState, timeLeft]);

  // Generování otázky
  const generateQuestion = (diff: DifficultyKey): Question => {
    const config = DIFFICULTY_CONFIG[diff];
    const operation = config.operations[Math.floor(Math.random() * config.operations.length)];

    let num1: number, num2: number, answer: number;

    if (operation === '×') {
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 * num2;
    } else {
      num1 = Math.floor(Math.random() * config.maxNumber) + 1;
      num2 = Math.floor(Math.random() * config.maxNumber) + 1;

      if (operation === '+') {
        if (diff === 'easy') {
          num1 = Math.floor(Math.random() * 5) + 1;
          num2 = Math.floor(Math.random() * (10 - num1)) + 1;
        }
        answer = num1 + num2;
      } else if (operation === '-') {
        if (num1 < num2) {
          [num1, num2] = [num2, num1];
        }
        answer = num1 - num2;
      } else {
        answer = 0;
      }
    }

    return { num1, num2, operation, answer };
  };

  // Start hry
  const startGame = (diff: DifficultyKey) => {
    setDifficulty(diff);
    setScore(0);
    setTimeLeft(DIFFICULTY_CONFIG[diff].time);
    setCurrentQuestion(generateQuestion(diff));
    setUserAnswer('');
    setFeedback(null);
    setGameState('playing');
  };

  // Kontrola odpovědi
  const checkAnswer = () => {
    if (userAnswer === '' || !currentQuestion || !difficulty) return;

    const isCorrect = parseInt(userAnswer) === currentQuestion.answer;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      setFeedback(null);
      setUserAnswer('');
      setCurrentQuestion(generateQuestion(difficulty));
    }, 800);
  };

  // Ukončení hry
  const finishGame = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (difficulty) {
      saveScore(difficulty, score);
    }

    setGameState('finished');
  };

  // Uložení skóre
  const saveScore = async (diff: DifficultyKey, newScore: number) => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      let scores: LeaderboardData = data ? JSON.parse(data) : { easy: [], medium: [], hard: [] };

      const newEntry: ScoreEntry = {
        score: newScore,
        date: new Date().toISOString(),
        id: Date.now().toString(),
      };

      scores[diff].push(newEntry);
      scores[diff].sort((a, b) => b.score - a.score);
      scores[diff] = scores[diff].slice(0, 5);

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
      setLeaderboard(scores);

      if (scores[diff].length > 0 && scores[diff][0].score === newScore) {
        setPersonalBest(newScore);
      } else {
        setPersonalBest(null);
      }
    } catch (error) {
      console.error('Chyba při ukládání skóre:', error);
    }
  };

  // Načtení žebříčku
  const loadLeaderboard = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setLeaderboard(JSON.parse(data));
      }
    } catch (error) {
      console.error('Chyba při načítání žebříčku:', error);
    }
  };

  // Vymazání historie
  const clearHistory = () => {
    Alert.alert('Vymazat historii', 'Opravdu chcete vymazat všechny výsledky?', [
      { text: 'Zrušit', style: 'cancel' },
      {
        text: 'Vymazat',
        style: 'destructive',
        onPress: async () => {
          try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            setLeaderboard({ easy: [], medium: [], hard: [] });
          } catch (error) {
            console.error('Chyba při mazání historie:', error);
          }
        },
      },
    ]);
  };

  // Renderování podle stavu
  switch (gameState) {
    case 'start':
      return (
        <StartScreen
          onStartGame={startGame}
          onShowLeaderboard={() => {
            loadLeaderboard();
            setGameState('leaderboard');
          }}
        />
      );

    case 'playing':
      return (
        <PlayingScreen
          timeLeft={timeLeft}
          score={score}
          currentQuestion={currentQuestion}
          userAnswer={userAnswer}
          feedback={feedback}
          onAnswerChange={setUserAnswer}
          onSubmitAnswer={checkAnswer}
        />
      );

    case 'finished':
      return (
        <FinishedScreen
          score={score}
          difficulty={difficulty}
          personalBest={personalBest}
          leaderboard={leaderboard}
          onPlayAgain={() => difficulty && startGame(difficulty)}
          onShowLeaderboard={() => {
            loadLeaderboard();
            setGameState('leaderboard');
          }}
          onBackToMenu={() => setGameState('start')}
        />
      );

    case 'leaderboard':
      return (
        <LeaderboardScreen
          leaderboard={leaderboard}
          onClearHistory={clearHistory}
          onBackToMenu={() => setGameState('start')}
        />
      );

    default:
      return (
        <StartScreen
          onStartGame={startGame}
          onShowLeaderboard={() => {
            loadLeaderboard();
            setGameState('leaderboard');
          }}
        />
      );
  }
}
