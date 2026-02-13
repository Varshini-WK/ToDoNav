import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Ionicons from 'react-native-vector-icons/Ionicons'

import AllTodosScreen from '../screens/AllTodosScreen'
import CompletedScreen from '../screens/CompletedScreen'
import PendingScreen from '../screens/PendingScreen'

const Tab = createBottomTabNavigator()

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName

          if (route.name === 'All') {
            iconName = 'list'
          } else if (route.name === 'Completed') {
            iconName = 'checkmark-done'
          } else if (route.name === 'Pending') {
            iconName = 'time'
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: 'blue',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="All" component={AllTodosScreen} />
      <Tab.Screen name="Completed" component={CompletedScreen} />
      <Tab.Screen name="Pending" component={PendingScreen} />
    </Tab.Navigator>
  )
}

export default BottomTabs
