import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/Colors';
import { DIFFICULTY_CONFIG, DifficultyKey, LeaderboardData } from '@/constants/Game';

interface LeaderboardScreenProps {
  leaderboard: LeaderboardData;
  onClearHistory: () => void;
  onBackToMenu: () => void;
}

export function LeaderboardScreen({
  leaderboard,
  onClearHistory,
  onBackToMenu,
}: LeaderboardScreenProps) {
  const formatDate = (isoString: string): string => {
    const date = new Date(isoString);
    return `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Žebříček</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {(Object.entries(DIFFICULTY_CONFIG) as [DifficultyKey, typeof DIFFICULTY_CONFIG.easy][]).map(
          ([key, config]) => (
            <View key={key} style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.colorBar, { backgroundColor: config.color }]} />
                <Text style={styles.sectionTitle}>{config.name}</Text>
              </View>

              <View style={styles.card}>
                {leaderboard[key] && leaderboard[key].length > 0 ? (
                  leaderboard[key].map((entry, index) => (
                    <View
                      key={entry.id}
                      style={[
                        styles.entry,
                        index < leaderboard[key].length - 1 && styles.entryBorder,
                      ]}
                    >
                      <View style={styles.entryLeft}>
                        <View
                          style={[
                            styles.rankBadge,
                            index === 0 && styles.rankGold,
                            index === 1 && styles.rankSilver,
                            index === 2 && styles.rankBronze,
                            index > 2 && styles.rankOther,
                          ]}
                        >
                          <Text style={styles.rankText}>{index + 1}</Text>
                        </View>
                        <Text style={styles.dateText}>{formatDate(entry.date)}</Text>
                      </View>
                      <View style={styles.scoreBadge}>
                        <Text style={styles.scoreText}>{entry.score}</Text>
                      </View>
                    </View>
                  ))
                ) : (
                  <Text style={styles.noResults}>Zatím žádné výsledky</Text>
                )}
              </View>
            </View>
          )
        )}

        <View style={styles.actions}>
          <TouchableOpacity onPress={onClearHistory} style={styles.deleteButton} activeOpacity={0.8}>
            <Ionicons name="trash" size={24} color={COLORS.white} />
            <Text style={styles.deleteButtonText}>Vymazat historii</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onBackToMenu} style={styles.backButton} activeOpacity={0.8}>
            <Ionicons name="arrow-back" size={24} color={COLORS.black} />
            <Text style={styles.backButtonText}>Zpět na hlavní menu</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingTop: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gray800,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  colorBar: {
    width: 8,
    height: 32,
    borderRadius: 4,
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray800,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  entry: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  entryBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankGold: {
    backgroundColor: COLORS.yellow400,
  },
  rankSilver: {
    backgroundColor: COLORS.gray300,
  },
  rankBronze: {
    backgroundColor: COLORS.orange,
  },
  rankOther: {
    backgroundColor: COLORS.gray200,
  },
  rankText: {
    fontWeight: 'bold',
    color: COLORS.gray800,
  },
  dateText: {
    fontSize: 16,
    color: COLORS.gray600,
    marginLeft: 16,
  },
  scoreBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scoreText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  noResults: {
    fontSize: 16,
    color: COLORS.gray400,
    textAlign: 'center',
    paddingVertical: 32,
  },
  actions: {
    gap: 12,
  },
  deleteButton: {
    backgroundColor: COLORS.red500,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  deleteButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  backButton: {
    backgroundColor: COLORS.gray200,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: COLORS.gray800,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
