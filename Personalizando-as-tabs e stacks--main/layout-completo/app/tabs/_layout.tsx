import { AntDesign, Entypo, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#3b82f6', // Cor da aba selecionada (Azul)
      tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
      tabBarStyle: {
        backgroundColor: "#f63b9c",
        height: 100,
      },
      tabBarLabelStyle: {
        fontSize: 1,
        fontWeight: "bold"
      }

    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} />

        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
       
      <Tabs.Screen
        name="cartao"
        options={{
          title: "Cartão",
          tabBarIcon: ({ color }) => <Entypo name="credit-card" size={24} color={color} />
        }}
      />

      
    </Tabs>
  );
}