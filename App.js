import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SplashScreen from './src/pages/SplashScreen';
import SignupScreen from './src/pages/SignupScreen';
import SigninScreen from './src/pages/SigninScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('signin');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'signup':
        return <SignupScreen onNavigateToSignin={() => setCurrentScreen('signin')} />;
      case 'signin':
        return <SigninScreen onNavigateToSignup={() => setCurrentScreen('signup')} />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
