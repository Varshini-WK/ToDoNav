import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

import AllTodosScreen from '../screens/AllTodosScreen'
import CompletedScreen from '../screens/CompletedScreen'
import PendingScreen from '../screens/PendingScreen'

import AllIcon from '../assets/all.svg'
import DoneIcon from '../assets/done.svg'
import PendingIcon from '../assets/pending.svg'

const Tab = createBottomTabNavigator()

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'All') {
            return <AllIcon width={size} height={size} fill={color} />
          } else if (route.name === 'Completed') {
            return <DoneIcon width={size} height={size} fill={color} />
          } else if (route.name === 'Pending') {
            return <PendingIcon width={size} height={size} fill={color} />
          }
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
