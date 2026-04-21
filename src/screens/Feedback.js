import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import theme from '../theme';
import { Button } from '../components/Button';

export function Feedback() {
  const navigation = useNavigation();
  const route = useRoute();
  const { isInDiet } = route.params;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: isInDiet ? theme.COLORS.GREEN_DARK : theme.COLORS.RED_DARK }]}>
        {isInDiet ? 'Continue assim!' : 'Que pena!'}
      </Text>
      
      <Text style={styles.subtitle}>
        {isInDiet 
          ? 'Você continua dentro da dieta. Muito bem!' 
          : 'Você saiu da dieta dessa vez, mas continue se esforçando e não desista!'}
      </Text>

      <View style={styles.imagePlaceholder}>
        <Text style={{ fontSize: 100 }}>{isInDiet ? '🥗' : '🍕'}</Text>
      </View>

      <View style={{ width: '100%', marginTop: 32 }}>
        <Button 
          title="Ir para a página inicial" 
          onPress={() => navigation.navigate('Home')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.COLORS.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  title: {
    fontSize: theme.FONT_SIZE.XL,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: theme.FONT_SIZE.MD,
    color: theme.COLORS.GRAY_1,
    textAlign: 'center',
    marginBottom: 40,
  },
  imagePlaceholder: {
    width: 224,
    height: 288,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
