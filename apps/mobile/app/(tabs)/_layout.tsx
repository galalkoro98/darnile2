import React from 'react'
import { Tabs } from 'expo-router'
import { View, Text, Platform } from 'react-native'
import { colors } from '../../constants/theme'

function TabIcon({ icon, label, focused }: { icon: string; label: string; focused: boolean }) {
  return (
    <View style={{ alignItems: 'center', paddingTop: 4 }}>
      <Text style={{ fontSize: 22, marginBottom: 2, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
      <Text
        style={{
          fontFamily: 'Geist',
          fontSize: 10,
          color: focused ? colors.navy : colors.inkMuted,
          fontWeight: focused ? '500' : '400',
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>
    </View>
  )
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(250,247,240,0.96)',
          borderTopWidth: 0.5,
          borderTopColor: colors.paperEdge,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
          height: Platform.OS === 'ios' ? 82 : 64,
          elevation: 0,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="🏠" label="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="card"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="💳" label="Card" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="send"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="↗️" label="Send" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="📋" label="History" focused={focused} />,
        }}
      />
    </Tabs>
  )
}
