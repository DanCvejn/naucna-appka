import React, { useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/Colors';
import { Question } from '@/constants/Game';

interface PlayingScreenProps {
  timeLeft: number;
  score: number;
  currentQuestion: Question | null;
  userAnswer: string;
  feedback: 'correct' | 'wrong' | null;
  onAnswerChange: (answer: string) => void;
  onSubmitAnswer: () => void;
}

export function PlayingScreen({
  timeLeft,
  score,
  currentQuestion,
  userAnswer,
  feedback,
  onAnswerChange,
  onSubmitAnswer,
}: PlayingScreenProps) {
  const inputRef = useRef<TextInput>(null);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Feedback overlay */}
      {feedback && (
        <View style={styles.feedbackOverlay}>
          {feedback === 'correct' ? (
            <View style={styles.feedbackCorrect}>
              <Ionicons name="checkmark-circle" size={80} color={COLORS.white} />
            </View>
          ) : (
            <View style={styles.feedbackWrong}>
              <Ionicons name="close-circle" size={80} color={COLORS.white} />
            </View>
          )}
        </View>
      )}

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.row}>
            <View style={styles.timeCircle}>
              <Text style={styles.timeText}>{timeLeft}</Text>
            </View>
            <Text style={styles.headerLabel}>sekund</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.headerLabel}>Skóre:</Text>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreText}>{score}</Text>
            </View>
          </View>
        </View>

        {/* Otázka */}
        <View style={styles.questionContainer}>
          {currentQuestion && (
            <View style={styles.questionCard}>
              <Text style={styles.questionText}>
                {currentQuestion.num1} {currentQuestion.operation} {currentQuestion.num2} = ?
              </Text>

              <TextInput
                ref={inputRef}
                value={userAnswer}
                onChangeText={onAnswerChange}
                onSubmitEditing={onSubmitAnswer}
                keyboardType="numeric"
                placeholder="Tvoje odpověď"
                placeholderTextColor={COLORS.gray400}
                style={styles.answerInput}
                returnKeyType="done"
                editable={!feedback}
              />

              <TouchableOpacity
                onPress={onSubmitAnswer}
                disabled={!userAnswer || feedback !== null}
                style={[styles.confirmButton, (!userAnswer || feedback) && styles.confirmButtonDisabled]}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmButtonText}>Potvrdit</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  feedbackOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  feedbackCorrect: {
    backgroundColor: COLORS.green500,
    borderRadius: 80,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
  },
  feedbackWrong: {
    backgroundColor: COLORS.red500,
    borderRadius: 80,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 16,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeCircle: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerLabel: {
    color: COLORS.gray600,
    fontSize: 18,
    marginLeft: 12,
  },
  scoreCircle: {
    backgroundColor: COLORS.green500,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginLeft: 12,
  },
  scoreText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  questionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  questionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 48,
    width: '100%',
    maxWidth: 500,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
  questionText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORS.gray800,
    textAlign: 'center',
    marginBottom: 32,
  },
  answerInput: {
    backgroundColor: COLORS.slate100,
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 20,
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gray800,
    textAlign: 'center',
    marginBottom: 24,
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 20,
  },
  confirmButtonDisabled: {
    backgroundColor: COLORS.gray300,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
