import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import { CalculatorScreen } from '../screens/CalculatorScreen';
import { TimerScreen } from '../screens/TimerScreen';
import { NotesScreen } from '../screens/NotesScreen';
import { QRScreen } from '../screens/QRScreen';
import { PasswordScreen } from '../screens/PasswordScreen';
import { UnitConverterScreen } from '../screens/UnitConverterScreen';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === 'Calculator') iconName = 'calculator';
          else if (route.name === 'Timer') iconName = 'timer-outline';
          else if (route.name === 'Notes') iconName = 'notebook-outline';
          else if (route.name === 'QR') iconName = 'qrcode';
          else if (route.name === 'Password') iconName = 'lock-outline';
          else if (route.name === 'Units') iconName = 'ruler';

          return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.calculator, // Will be overridden per screen if possible or kept consistent
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.surface,
        },
        headerStyle: {
          backgroundColor: colors.background,
          borderBottomColor: colors.surface,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          color: colors.text,
          fontFamily: 'monospace',
        },
      })}
    >
      <Tab.Screen
        name="Calculator"
        component={CalculatorScreen}
        options={{ tabBarActiveTintColor: colors.calculator }}
      />
      <Tab.Screen
        name="Timer"
        component={TimerScreen}
        options={{ tabBarActiveTintColor: colors.timer }}
      />
      <Tab.Screen
        name="Notes"
        component={NotesScreen}
        options={{ tabBarActiveTintColor: colors.notes }}
      />
      <Tab.Screen
        name="QR"
        component={QRScreen}
        options={{ tabBarActiveTintColor: colors.qr }}
      />
      <Tab.Screen
        name="Password"
        component={PasswordScreen}
        options={{ tabBarActiveTintColor: colors.password }}
      />
      <Tab.Screen
        name="Units"
        component={UnitConverterScreen}
        options={{ tabBarActiveTintColor: colors.unitConverter }}
      />
    </Tab.Navigator>
  );
};
