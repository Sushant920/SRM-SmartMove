import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ParkingScreen from '../screens/ParkingScreen';
import NavigationScreen from '../screens/NavigationScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const tabLabel = (name) => ({ tabBarLabel: name });
const tabIcon = (label) => ({ tabBarIcon: ({ focused }) => <Text style={{ color: focused ? colors.primary : colors.textMuted, fontSize: 20 }}>{label}</Text> });

export default function RootTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background, borderBottomColor: colors.border },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ ...tabLabel('Home'), ...tabIcon('🏠') }} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} options={{ ...tabLabel('Analytics'), ...tabIcon('📊') }} />
      <Tab.Screen name="Parking" component={ParkingScreen} options={{ ...tabLabel('Parking'), ...tabIcon('🅿️') }} />
      <Tab.Screen name="Navigate" component={NavigationScreen} options={{ ...tabLabel('Navigate'), ...tabIcon('🧭') }} />
    </Tab.Navigator>
  );
}
