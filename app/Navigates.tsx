import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BookingForm from "./BookingForm"; // your form page

export type RootStackParamList = {
  Home: undefined;
  BookingForm: { shipName: string; route: string; price: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="BookingForm" component={BookingForm} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
