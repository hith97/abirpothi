import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const RadioGroup = ({ label, options, selectedValue, onValueChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.optionsWrapper}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={styles.option}
            onPress={() => onValueChange(option.value)}
          >
            <View style={[styles.outerCircle, selectedValue === option.value && styles.selectedOuter]}>
              {selectedValue === option.value && (
                <View style={styles.innerCircle} />
              )}
            </View>
            <Text style={styles.optionText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  label: {
    fontSize: 14,
    color: '#482708', // Secondary color
    fontWeight: 'bold',
    marginBottom: 10,
  },
  optionsWrapper: {
    flexDirection: 'row',
    gap: 30,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outerCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  selectedOuter: {
    borderColor: '#fcad2a', // Primary color
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fcad2a', // Primary color
  },
  optionText: {
    fontSize: 14,
    color: '#482708', // Secondary color
    fontWeight: '500',
  },
});

export default RadioGroup;
