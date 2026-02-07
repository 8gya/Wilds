import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="training" />
      <Stack.Screen name="leaderboard" />
      <Stack.Screen name="shop" />
    </Stack>
  );
}