import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import theme from '../theme';
import { mealsGetAll } from '../storage/meals';

export function Statistics() {
  const [stats, setStats] = useState({
    total: 0,
    inDiet: 0,
    outDiet: 0,
    percentage: '0.00',
    bestSequence: 0
  });
  const navigation = useNavigation();

  async function calculateStats() {
    const meals = await mealsGetAll();
    const total = meals.length;
    const inDiet = meals.filter(m => m.isInDiet).length;
    const outDiet = total - inDiet;
    const percentage = total > 0 ? (inDiet / total * 100).toFixed(2) : '0.00';

    // Cálculo da melhor sequência
    let bestSequence = 0;
    let currentSequence = 0;
    meals.forEach(m => {
      if (m.isInDiet) {
        currentSequence++;
        bestSequence = Math.max(bestSequence, currentSequence);
      } else {
        currentSequence = 0;
      }
    });

    setStats({ total, inDiet, outDiet, percentage, bestSequence });
  }

  useFocusEffect(useCallback(() => {
    calculateStats();
  }, []));

  const isPositive = parseFloat(stats.percentage) >= 50;

  return (
    <View style={[styles.container, { backgroundColor: isPositive ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }]}>
      <TouchableOpacity style={styles.header} onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>← Voltar</Text>
      </TouchableOpacity>

      <View style={styles.headerContent}>
        <Text style={styles.percentTitle}>{stats.percentage}%</Text>
        <Text style={styles.percentSubtitle}>das refeições dentro da dieta</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.statsTitle}>Estatísticas gerais</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{stats.bestSequence}</Text>
          <Text style={styles.cardSubtitle}>melhor sequência de pratos dentro da dieta</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{stats.total}</Text>
          <Text style={styles.cardSubtitle}>refeições registradas</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.card, styles.smallCard, { backgroundColor: theme.COLORS.GREEN_LIGHT }]}>
            <Text style={styles.cardTitle}>{stats.inDiet}</Text>
            <Text style={styles.cardSubtitle}>refeições dentro da dieta</Text>
          </View>

          <View style={[styles.card, styles.smallCard, { backgroundColor: theme.COLORS.RED_LIGHT }]}>
            <Text style={styles.cardTitle}>{stats.outDiet}</Text>
            <Text style={styles.cardSubtitle}>refeições fora da dieta</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  backButton: {
    fontSize: theme.FONT_SIZE.MD,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  headerContent: {
    alignItems: 'center',
    paddingBottom: 40,
    paddingTop: 20,
  },
  percentTitle: {
    fontSize: theme.FONT_SIZE.XXL,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  percentSubtitle: {
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_2,
  },
  content: {
    flex: 1,
    backgroundColor: theme.COLORS.WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: theme.FONT_SIZE.SM,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    backgroundColor: theme.COLORS.GRAY_6,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: theme.FONT_SIZE.XL,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  cardSubtitle: {
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_2,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  smallCard: {
    width: '48%',
  }
});
