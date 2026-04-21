import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import theme from '../theme';
import { Button } from '../components/Button';
import { mealRemoveById } from '../storage/meals';

export function MealDetails() {
  const route = useRoute();
  const navigation = useNavigation();
  const { meal } = route.params || {};

  function handleEdit() {
    navigation.navigate('NewMeal', { meal });
  }

  function handleRemove() {
    Alert.alert(
      'Remover',
      'Deseja realmente remover o registro da refeição?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Sim, remover', 
          onPress: async () => {
            try {
              await mealRemoveById(meal.id);
              navigation.navigate('Home');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível remover a refeição.');
            }
          } 
        }
      ]
    );
  }

  if (!meal) {
    return (
      <View style={styles.container}>
        <Text>Refeição não encontrada.</Text>
        <Button title="Voltar" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: meal.isInDiet ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Refeição</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{meal.title}</Text>
        <Text style={styles.description}>{meal.description}</Text>

        <Text style={styles.label}>Data e hora</Text>
        <Text style={styles.dateTime}>{meal.date} às {meal.hour}</Text>

        <View style={styles.statusBadge}>
          <View style={[styles.dot, { backgroundColor: meal.isInDiet ? theme.COLORS.GREEN_DARK : theme.COLORS.RED_DARK }]} />
          <Text style={styles.statusText}>
            {meal.isInDiet ? 'dentro da dieta' : 'fora da dieta'}
          </Text>
        </View>

        <View style={{ flex: 1, justifyContent: 'flex-end', marginBottom: 20 }}>
          <Button title="Editar refeição" onPress={handleEdit} />
          <Button title="Excluir refeição" type="SECONDARY" onPress={handleRemove} />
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
    height: 100,
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  backButton: {
    fontSize: theme.FONT_SIZE.MD,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  content: {
    flex: 1,
    backgroundColor: theme.COLORS.WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  title: {
    fontSize: theme.FONT_SIZE.XL,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
    marginBottom: 8,
  },
  description: {
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_2,
    marginBottom: 24,
  },
  label: {
    fontSize: theme.FONT_SIZE.SM,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
    marginBottom: 8,
  },
  dateTime: {
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_2,
    marginBottom: 24,
  },
  statusBadge: {
    width: 150,
    height: 34,
    backgroundColor: theme.COLORS.GRAY_6,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: theme.FONT_SIZE.SM,
    color: theme.COLORS.GRAY_1,
  }
});
