import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image, Alert, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator, Switch, useColorScheme,  } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { RootStackScreenProps } from '@/types/navigation';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import assets
import logo from '../../assets/images/logo.png';

interface LoginScreenProps {}

export const LoginScreen: React.FC<LoginScreenProps> = () => {
  const navigation = useNavigation<RootStackScreenProps<'Login'>['navigation']>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isDarkMode = useColorScheme() === 'dark';
  const insets = useSafeAreaInsets();

  useEffect(() => {
    checkBiometricAvailability();
    loadRememberedCredentials();
    loadBiometricPreference();
  }, []);

  const checkBiometricAvailability = async () => {
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    setBiometricAvailable(types.length > 0 && isEnrolled);
  };

  const loadRememberedCredentials = async () => {
    try {
      const storedEmail = await AsyncStorage.getItem('rememberedEmail');
      const storedPassword = await AsyncStorage.getItem('rememberedPassword');
      const remembered = await AsyncStorage.getItem('rememberMe');

      if (storedEmail && storedPassword && remembered === 'true') {
        setEmail(storedEmail);
        setPassword(storedPassword);
        setRememberMe(true);
      }
    } catch (error) {
      console.error('Error loading remembered credentials:', error);
    }
  };

  const loadBiometricPreference = async () => {
    try {
      const biometricPref = await AsyncStorage.getItem('biometricLogin');
      if (biometricPref === 'true') {
        setBiometricEnabled(true);
        authenticateWithBiometrics();
      }
    } catch (error) {
      console.error('Error loading biometric preference:', error);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    setErrorMessage(null);

    // Simulate API call (replace with actual API call)
    setTimeout(() => {
      setLoading(false);
      if (email === 'test@example.com' && password === 'password') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        if (rememberMe) {
          saveCredentials();
        } else {
          clearCredentials();
        }
        navigation.navigate('Home'); // Replace 'Home' with your actual home screen name
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setErrorMessage('Invalid email or password');
      }
    }, 2000);
  };

  const saveCredentials = async () => {
    try {
      await AsyncStorage.setItem('rememberedEmail', email);
      await AsyncStorage.setItem('rememberedPassword', password);
      await AsyncStorage.setItem('rememberMe', 'true');
    } catch (error) {
      console.error('Error saving credentials:', error);
    }
  };

  const clearCredentials = async () => {
    try {
      await AsyncStorage.removeItem('rememberedEmail');
      await AsyncStorage.removeItem('rememberedPassword');
      await AsyncStorage.removeItem('rememberMe');
    } catch (error) {
      console.error('Error clearing credentials:', error);
    }
  };

  const authenticateWithBiometrics = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to login',
      fallbackLabel: 'Use Password',
    });

    if (result.success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.navigate('Home'); // Replace 'Home' with your actual home screen name
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Authentication Failed', 'Please try again or use password.');
    }
  };

  const toggleBiometricLogin = async (value: boolean) => {
    setBiometricEnabled(value);
    try {
      await AsyncStorage.setItem('biometricLogin', value.toString());
    } catch (error) {
      console.error('Error saving biometric preference:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: isDarkMode ? '#000' : '#fff' }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.content}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />

            <Text style={[styles.title, { color: isDarkMode ? '#fff' : '#000' }]}>Login</Text>

            {errorMessage && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            )}

            <TextInput
              style={[styles.input, { backgroundColor: isDarkMode ? '#333' : '#f2f2f2', color: isDarkMode ? '#fff' : '#000' }]}
              placeholder="Email"
              placeholderTextColor={isDarkMode ? '#ccc' : '#888'}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={[styles.input, { backgroundColor: isDarkMode ? '#333' : '#f2f2f2', color: isDarkMode ? '#fff' : '#000' }]}
              placeholder="Password"
              placeholderTextColor={isDarkMode ? '#ccc' : '#888'}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <View style={styles.rememberMeContainer}>
              <View style={styles.rememberMeRow}>
                <Switch
                  value={rememberMe}
                  onValueChange={setRememberMe}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={rememberMe ? '#f5dd4b' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                />
                <Text style={[styles.rememberMeText, { color: isDarkMode ? '#fff' : '#000' }]}>Remember Me</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotPasswordButton} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginButtonText}>Login</Text>
              )}
            </TouchableOpacity>

            {biometricAvailable && (
              <View style={styles.biometricContainer}>
                <Text style={[styles.biometricLabel, { color: isDarkMode ? '#fff' : '#000' }]}>Biometric Login</Text>
                <Switch
                  value={biometricEnabled}
                  onValueChange={toggleBiometricLogin}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={biometricEnabled ? '#f5dd4b' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                />
              </View>
            )}

            <TouchableOpacity style={styles.signupButton} onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.signupText}>
                Don't have an account? <Text style={styles.signupLink}>Sign up</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberMeText: {
    marginLeft: 8,
    fontSize: 16,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  forgotPasswordText: {
    color: 'blue',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signupButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 16,
  },
  signupLink: {
    color: 'blue',
  },
  errorContainer: {
    backgroundColor: '#ffcccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
  },
  biometricContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },
  biometricLabel: {
    fontSize: 16,
  },
});

export default LoginScreen;
