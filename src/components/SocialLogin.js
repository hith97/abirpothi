import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, FontAwesome, AntDesign } from '@expo/vector-icons';

const SocialLogin = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconWrapper}>
        <Ionicons name="mail-outline" size={24} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconWrapper}>
        <AntDesign name="google" size={24} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconWrapper}>
        <FontAwesome name="facebook" size={24} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconWrapper}>
        <FontAwesome name="twitter" size={24} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.iconWrapper}>
        <AntDesign name="apple1" size={24} color="#555" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 15,
  },
  iconWrapper: {
    width: 45,
    height: 45,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SocialLogin;
