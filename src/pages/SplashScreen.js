import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SplashScreen = ({ onFinish }) => {
  const scale = useRef(new Animated.Value(0.68)).current;
  const opacity = useRef(new Animated.Value(0.1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish?.();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish, opacity, scale]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.logoWrap,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
        >
          <Image
            source={require('../../assets/abirpothi_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </Animated.View>
        <Animated.Text style={[styles.brandText, { opacity }]}>AbirPothi</Animated.Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 210,
    height: 110,
  },
  brandText: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: '#2c2c2c',
    letterSpacing: 0.4,
  },
});

export default SplashScreen;
