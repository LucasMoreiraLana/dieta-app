import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, SectionList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import theme from '../theme';
import { Button } from '../components/Button';
import { mealsGetAll } from '../storage/meals';

export function Home() {
  const [meals, setMeals] = useState([]);
  const navigation = useNavigation();

  function handleNewMeal() {
    navigation.navigate('NewMeal');
  }

  function handleOpenStatistics() {
    navigation.navigate('Statistics');
  }

  function handleOpenMealDetails(meal) {
    navigation.navigate('MealDetails', { meal });
  }

  async function fetchMeals() {
    try {
      const data = await mealsGetAll();
      
      // Agrupar por data para SectionList
      const grouped = data.reduce((acc, meal) => {
        const date = meal.date;
        const section = acc.find(s => s.title === date);
        if (section) {
          section.data.push(meal);
        } else {
          acc.push({ title: date, data: [meal] });
        }
        return acc;
      }, []);

      setMeals(grouped.sort((a, b) => b.title.localeCompare(a.title)));
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar as refeições.');
    }
  }

  useFocusEffect(useCallback(() => {
    fetchMeals();
  }, []));

  const totalMeals = meals.reduce((acc, section) => acc + section.data.length, 0);
  const mealsInDiet = meals.reduce((acc, section) => 
    acc + section.data.filter(m => m.isInDiet).length, 0
  );
  const percentage = totalMeals > 0 ? (mealsInDiet / totalMeals * 100).toFixed(2) : '0.00';

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[
          styles.percentContainer, 
          { backgroundColor: parseFloat(percentage) >= 50 ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }
        ]}
        onPress={handleOpenStatistics}
      >
        <Text style={styles.percentTitle}>{percentage}%</Text>
        <Text style={styles.percentSubtitle}>das refeições dentro da dieta</Text>
      </TouchableOpacity>

      <Text style={styles.mealsLabel}>Refeições</Text>
      <Button title="+ Nova refeição" onPress={handleNewMeal} />

      <SectionList
        sections={meals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.mealCard} onPress={() => handleOpenMealDetails(item)}>
            <Text style={styles.mealTime}>{item.hour}</Text>
            <View style={styles.mealDivider} />
            <Text style={styles.mealTitle} numberOfLines={1}>{item.title}</Text>
            <View style={[
              styles.mealStatus, 
              { backgroundColor: item.isInDiet ? theme.COLORS.GREEN_MID : theme.COLORS.RED_MID }
            ]} />
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLORS.WHITE,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  percentContainer: {
    width: '100%',
    paddingVertical: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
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
  mealsLabel: {
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_1,
    marginBottom: 8,
  },
  sectionHeader: {
    fontSize: theme.FONT_SIZE.LG,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
    marginTop: 32,
    marginBottom: 8,
  },
  mealCard: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_5,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  mealTime: {
    fontSize: theme.FONT_SIZE.XS,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  mealDivider: {
    width: 1,
    height: 14,
    backgroundColor: theme.COLORS.GRAY_4,
    marginHorizontal: 12,
  },
  mealTitle: {
    flex: 1,
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_2,
  },
  mealStatus: {
    width: 14,
    height: 14,
    borderRadius: 7,
  }
});
