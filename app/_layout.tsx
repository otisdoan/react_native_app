import React, { useEffect } from "react";
import { NativeBaseProvider } from "native-base";
import { Provider } from "react-redux";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import "../global.css";

import { store } from "../src/store/store";
import { useAppDispatch } from "../src/store/hooks";
import { getCurrentUser } from "../src/store/slices/authSlice";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";

function AppContent() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Try to get current user on app start
    dispatch(getCurrentUser());
  }, [dispatch]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="login/index" />
      <Stack.Screen name="register/index" />
      <Stack.Screen name="product/[slug]" />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <GluestackUIProvider>
        <NativeBaseProvider>
          <AppContent />
          <StatusBar style="auto" />
        </NativeBaseProvider>
      </GluestackUIProvider>
    </Provider>
  );
}
