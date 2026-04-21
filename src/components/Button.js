import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export function Button({ title, type = 'PRIMARY', ...rest }) {
  return (
    <TouchableOpacity 
      style={[
        styles.container, 
        type === 'SECONDARY' ? styles.secondary : styles.primary
      ]} 
      {...rest}
    >
      <Text style={[
        styles.title, 
        type === 'SECONDARY' ? styles.titleSecondary : styles.titlePrimary
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 56,
    maxHeight: 56,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 10,
  },
  primary: {
    backgroundColor: theme.COLORS.GRAY_2,
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.COLORS.GRAY_1,
  },
  title: {
    fontSize: theme.FONT_SIZE.MD,
    fontWeight: 'bold',
  },
  titlePrimary: {
    color: theme.COLORS.WHITE,
  },
  titleSecondary: {
    color: theme.COLORS.GRAY_1,
  }
});
