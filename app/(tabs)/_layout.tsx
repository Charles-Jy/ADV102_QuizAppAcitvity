import { Stack } from "expo-router";
import { QuestionProvider } from "../QuestionContext";
import { TimerProvider } from "../TimerContext";

export default function RootLayout() {
  return (
    <TimerProvider>
      <QuestionProvider>
        <Stack>
          <Stack.Screen name="dashboard" options={{ headerShown: false }} />
          <Stack.Screen name="settings" options={{ headerShown: false }} />
        </Stack>
      </QuestionProvider>
    </TimerProvider>
  );
}
