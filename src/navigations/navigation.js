import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, PermissionsAndroid, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import SplashScreen from '../screens/splashscreen';
import HomeScreen from '../screens/homescreen';
import SendScreen from '../screens/sendscreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ChatScreen from '../screens/ChatScreen';
import { checkFilePermissions } from '../utils/libraryHelpers';

import { navigationRef } from '../utils/NavigationUtil';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    checkFilePermissions()

  }, []);

  // if (!initialRoute) {
  //   return (
  //     <View style={{ flex: 1, backgroundColor: '#0A0A1A', justifyContent: 'center', alignItems: 'center' }}>
  //       <ActivityIndicator size="large" color="#6C63FF" />
  //     </View>
  //   );
  // }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={{ headerShown: false }}>
        {/* Splash Screen */}
        <Stack.Screen name="SplashScreen" component={SplashScreen} />

        {/* Auth Screens */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />

        {/* Main App */}
        <Stack.Screen name="ChatScreen" component={ChatScreen} />

        {/* Legacy Screens */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="SendScreen" component={SendScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;