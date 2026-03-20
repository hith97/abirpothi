import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const Logo = ({ showTagline = false }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/abirpothi_logo.png')} 
        style={styles.logoImage} 
        resizeMode="contain"
      />
      {showTagline && (
        <Text style={styles.tagline}>
          All type of news from all trusted sources for all type of people
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 250,
    height: 100,
  },
  tagline: {
    marginTop: 10,
    fontSize: 14,
    color: '#482708', // Secondary color
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
    fontWeight: '500',
  },
});

export default Logo;
