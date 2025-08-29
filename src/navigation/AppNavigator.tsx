import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  HabitsScreen,
  HomeScreen,
  LoginScreen,
  ProfileScreen,
  SignupScreen,
  TasksScreen,
  TrackerScreen,
} from '../screens';
import { StatusBar } from 'react-native';
import CustomTabBar from '../components/CustomTabBar';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator({isLoggedIn}: {isLoggedIn: React.Dispatch<React.SetStateAction<boolean>> | boolean}) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          backgroundColor: '#fff',
        },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name='Home' component={HomeScreen} />
      <Tab.Screen name='Tasks' component={TasksScreen} />
      <Tab.Screen name='Habits' component={HabitsScreen} />
      <Tab.Screen name='Tracker' component={TrackerScreen} />
      {/* <Tab.Screen name='Profile' component={ProfileScreen} /> */}
      <Tab.Screen name='Profile'>
        {(props) => (
          <ProfileScreen {...props} isLoggedIn={isLoggedIn} />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <>
      <StatusBar backgroundColor='#fff' barStyle='dark-content' />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isLoggedIn ? (
            <Stack.Screen name='Main'>
              {(props) => (
                <TabNavigator {...props} isLoggedIn={setIsLoggedIn} />
              )}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name='Login'>
                {(props) => (
                  <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />
                )}
              </Stack.Screen>
              <Stack.Screen name='Signup' component={SignupScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
