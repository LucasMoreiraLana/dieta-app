import React, { useState } from 'react';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import theme from '../theme';
import { Button } from '../components/Button';
import { mealCreate, mealUpdate } from '../storage/meals';

export function NewMeal() {
  const route = useRoute();
  const navigation = useNavigation();
  const { meal } = route.params || {};

  const [title, setTitle] = useState(meal?.title || '');
  const [description, setDescription] = useState(meal?.description || '');
  const [date, setDate] = useState(meal?.date || '');
  const [hour, setHour] = useState(meal?.hour || '');
  const [isInDiet, setIsInDiet] = useState(meal?.isInDiet ?? true);

  async function handleSave() {
    if (!title || !description || !date || !hour) {
      return Alert.alert('Aviso', 'Preencha todos os campos.');
    }

    const data = {
      id: meal?.id || uuidv4(),
      title,
      description,
      date,
      hour,
      isInDiet
    };

    try {
      if (meal) {
        await mealUpdate(data);
      } else {
        await mealCreate(data);
      }
      navigation.navigate('Feedback', { isInDiet });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a refeição.');
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{meal ? 'Editar refeição' : 'Nova refeição'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.label}>Nome</Text>
        <TextInput 
          style={styles.input} 
          value={title} 
          onChangeText={setTitle} 
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          multiline 
          numberOfLines={4} 
          value={description} 
          onChangeText={setDescription} 
        />

        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.label}>Data</Text>
            <TextInput 
              style={styles.input} 
              placeholder="DD/MM/AAAA"
              value={date} 
              onChangeText={setDate} 
            />
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Hora</Text>
            <TextInput 
              style={styles.input} 
              placeholder="HH:MM"
              value={hour} 
              onChangeText={setHour} 
            />
          </View>
        </View>

        <Text style={styles.label}>Está dentro da dieta?</Text>
        <View style={styles.row}>
          <TouchableOpacity 
            style={[
              styles.option, 
              isInDiet && styles.optionSelectedGreen
            ]}
            onPress={() => setIsInDiet(true)}
          >
            <View style={[styles.dot, { backgroundColor: theme.COLORS.GREEN_DARK }]} />
            <Text style={styles.optionText}>Sim</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.option, 
              !isInDiet && styles.optionSelectedRed
            ]}
            onPress={() => setIsInDiet(false)}
          >
            <View style={[styles.dot, { backgroundColor: theme.COLORS.RED_DARK }]} />
            <Text style={styles.optionText}>Não</Text>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1, justifyContent: 'flex-end', marginTop: 40 }}>
          <Button 
            title={meal ? 'Salvar alterações' : 'Cadastrar refeição'} 
            onPress={handleSave} 
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLORS.GRAY_7,
  },
  header: {
    height: 100,
    backgroundColor: theme.COLORS.GRAY_5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 30,
  },
  headerTitle: {
    fontSize: theme.FONT_SIZE.LG,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  },
  form: {
    padding: 24,
    backgroundColor: theme.COLORS.WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    flexGrow: 1,
  },
  label: {
    fontSize: theme.FONT_SIZE.SM,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_2,
    marginBottom: 4,
    marginTop: 20,
  },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_5,
    borderRadius: 6,
    paddingHorizontal: 16,
    fontSize: theme.FONT_SIZE.MD,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: '48%',
  },
  option: {
    width: '48%',
    height: 50,
    backgroundColor: theme.COLORS.GRAY_6,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  optionSelectedGreen: {
    backgroundColor: theme.COLORS.GREEN_LIGHT,
    borderWidth: 1,
    borderColor: theme.COLORS.GREEN_DARK,
  },
  optionSelectedRed: {
    backgroundColor: theme.COLORS.RED_LIGHT,
    borderWidth: 1,
    borderColor: theme.COLORS.RED_DARK,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  optionText: {
    fontSize: theme.FONT_SIZE.SM,
    fontWeight: 'bold',
    color: theme.COLORS.GRAY_1,
  }
});
