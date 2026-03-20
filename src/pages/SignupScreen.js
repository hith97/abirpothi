import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Text, TouchableOpacity } from 'react-native';
import Logo from '../components/Logo';
import Input from '../components/Input';
import Button from '../components/Button';
import RadioGroup from '../components/RadioGroup';
import SocialLogin from '../components/SocialLogin';

const SignupScreen = ({ onNavigateToSignin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 372837 32873');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('media');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Logo />
        </View>

        <View style={styles.form}>
          <Input
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
          />
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
          />
          <Input
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone number"
            keyboardType="phone-pad"
          />
          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry={true}
          />

          <RadioGroup
            label="I am a"
            options={[
              { label: 'Media Reporter', value: 'media' },
              { label: 'Visitor', value: 'visitor' },
            ]}
            selectedValue={userType}
            onValueChange={setUserType}
          />

          <Button 
            title="Sign Up" 
            onPress={() => console.log('Sign Up Pressed')} 
            style={styles.signupButton}
          />

          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>or sign in with</Text>
            <View style={styles.line} />
          </View>

          <SocialLogin />

          <Text style={styles.footerText}>
            By signing up to News24 you are accepting our {'\n'}
            <Text style={styles.boldText}>Terms & Conditions</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
  },
  form: {
    paddingHorizontal: 30,
  },
  signupButton: {
    marginTop: 10,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#482708', // Secondary color
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 12,
    color: '#482708', // Secondary color
    fontWeight: 'bold',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#333',
    fontSize: 12,
    lineHeight: 18,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#482708', // Secondary color
  },
});

export default SignupScreen;
