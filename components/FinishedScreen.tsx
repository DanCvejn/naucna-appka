import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/Colors';
import { DIFFICULTY_CONFIG, DifficultyKey, LeaderboardData } from '@/constants/Game';

interface FinishedScreenProps {
  score: number;
  difficulty: DifficultyKey | null;
  personalBest: number | null;
  leaderboard: LeaderboardData;
  onPlayAgain: () => void;
  onShowLeaderboard: () => void;
  onBackToMenu: () => void;
}

export function FinishedScreen({
  score,
  difficulty,
  personalBest,
  leaderboard,
  onPlayAgain,
  onShowLeaderboard,
  onBackToMenu,
}: FinishedScreenProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Konec hry!</Text>
          <Text style={styles.subtitle}>
            Obtížnost: {difficulty && DIFFICULTY_CONFIG[difficulty].name}
          </Text>

          <View style={styles.scoreCircle}>
            <Text style={styles.scoreText}>{score}</Text>
          </View>

          <Text style={styles.message}>
            {personalBest ? '🎉 Nový osobní rekord!' : 'Správných odpovědí'}
          </Text>

          {difficulty && leaderboard[difficulty] && leaderboard[difficulty].length > 0 && (
            <View style={styles.bestScoreContainer}>
              <Text style={styles.bestScoreText}>
                Tvůj nejlepší výsledek: {leaderboard[difficulty][0].score}
              </Text>
            </View>
          )}

          <View style={styles.buttons}>
            <TouchableOpacity onPress={onPlayAgain} style={styles.playAgainButton} activeOpacity={0.8}>
              <Ionicons name="play" size={24} color={COLORS.white} />
              <Text style={styles.playAgainText}>Hrát znovu</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onShowLeaderboard}
              style={styles.leaderboardButton}
              activeOpacity={0.8}
            >
              <Ionicons name="trophy" size={24} color={COLORS.black} />
              <Text style={styles.leaderboardButtonText}>Žebříček</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onBackToMenu} style={styles.menuButton} activeOpacity={0.8}>
              <Text style={styles.menuButtonText}>Hlavní menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 40,
    paddingBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 40,
    width: '100%',
    maxWidth: 500,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gray800,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.gray600,
    marginBottom: 32,
    textAlign: 'center',
  },
  scoreCircle: {
    backgroundColor: COLORS.primary,
    borderRadius: 64,
    width: 128,
    height: 128,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  scoreText: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 18,
    color: COLORS.gray600,
    marginBottom: 32,
  },
  bestScoreContainer: {
    width: '100%',
    marginBottom: 32,
  },
  bestScoreText: {
    fontSize: 16,
    color: COLORS.gray600,
    textAlign: 'center',
    marginBottom: 12,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  playAgainButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  playAgainText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  leaderboardButton: {
    backgroundColor: COLORS.yellow400,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  leaderboardButtonText: {
    color: COLORS.gray800,
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  menuButton: {
    backgroundColor: COLORS.gray200,
    borderRadius: 16,
    paddingVertical: 16,
  },
  menuButtonText: {
    color: COLORS.gray800,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
