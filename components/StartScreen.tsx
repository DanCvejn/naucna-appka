import { COLORS } from '@/constants/Colors';
import { DIFFICULTY_CONFIG, DifficultyKey } from '@/constants/Game';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface StartScreenProps {
  onStartGame: (difficulty: DifficultyKey) => void;
  onShowLeaderboard: () => void;
}

export function StartScreen({ onStartGame, onShowLeaderboard }: StartScreenProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>Kalkulátor</Text>
          <Text style={styles.subtitle}>Procvič si matematiku zábavnou formou</Text>
        </View>

        <View style={styles.buttonsContainer}>
          {(Object.entries(DIFFICULTY_CONFIG) as [DifficultyKey, typeof DIFFICULTY_CONFIG.easy][]).map(
            ([key, config]) => (
              <TouchableOpacity
                key={key}
                onPress={() => onStartGame(key)}
                style={[styles.difficultyButton, { borderLeftColor: config.color }]}
                activeOpacity={0.8}
              >
                <Text style={styles.difficultyName}>{config.name}</Text>
                <Text style={styles.difficultyDescription}>{config.description}</Text>
                <Text style={styles.difficultyTime}>Čas: {config.time} sekund</Text>
              </TouchableOpacity>
            )
          )}
        </View>

        <TouchableOpacity
          onPress={onShowLeaderboard}
          style={styles.leaderboardButton}
          activeOpacity={0.8}
        >
          <Ionicons name="trophy" size={24} color={COLORS.black} />
          <Text style={styles.leaderboardButtonText}>Žebříček</Text>
        </TouchableOpacity>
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
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  logoContainer: {
    backgroundColor: COLORS.primary,
    borderRadius: 60,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.gray800,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.gray600,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    marginBottom: 24,
  },
  difficultyButton: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    borderLeftWidth: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  difficultyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray800,
    marginBottom: 4,
  },
  difficultyDescription: {
    fontSize: 16,
    color: COLORS.gray600,
    marginBottom: 8,
  },
  difficultyTime: {
    fontSize: 14,
    color: COLORS.gray500,
  },
  leaderboardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.yellow400,
    borderRadius: 50,
    paddingHorizontal: 32,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  leaderboardButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray800,
    marginLeft: 8,
  },
});
