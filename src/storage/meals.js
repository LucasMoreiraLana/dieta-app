import AsyncStorage from '@react-native-async-storage/async-storage';

const MEAL_COLLECTION = '@diet-control:meals';


import { v4 as uuidv4 } from 'uuid';

export async function mealCreate(newMeal) {
  try {
    const mealWithId = { ...newMeal, id: newMeal.id || uuidv4() };
    const storedMeals = await mealsGetAll();
    const storage = JSON.stringify([...storedMeals, mealWithId]);
    await AsyncStorage.setItem(MEAL_COLLECTION, storage);
  } catch (error) {
    throw error;
  }
}

export async function mealsGetAll() {
  try {
    const storage = await AsyncStorage.getItem(MEAL_COLLECTION);
    const meals = storage ? JSON.parse(storage) : [];
    return meals;
  } catch (error) {
    throw error;
  }
}

export async function mealUpdate(updatedMeal) {
  try {
    const storedMeals = await mealsGetAll();
    const filtered = storedMeals.filter(meal => meal.id !== updatedMeal.id);
    const storage = JSON.stringify([...filtered, updatedMeal]);
    await AsyncStorage.setItem(MEAL_COLLECTION, storage);
  } catch (error) {
    throw error;
  }
}

export async function mealRemoveById(id) {
  try {
    const storedMeals = await mealsGetAll();
    const filtered = storedMeals.filter(meal => meal.id !== id);
    const storage = JSON.stringify(filtered);
    await AsyncStorage.setItem(MEAL_COLLECTION, storage);
  } catch (error) {
    throw error;
  }
}
