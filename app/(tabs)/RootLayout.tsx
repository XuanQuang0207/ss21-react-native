import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { PermissionStatus } from 'expo-modules-core';
import * as Notifications from 'expo-notifications';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Alert, Button, View } from 'react-native';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const setupPermission = async () => {
  let { status } = await Notifications.getPermissionsAsync();

  if (status !== PermissionStatus.GRANTED) {
    const response = await Notifications.requestPermissionsAsync();
    status = response.status;
  }

  if (status !== PermissionStatus.GRANTED) {
    Alert.alert('Lỗi', 'Bạn đã từ chối quyền nhận thông báo!');
    return false;
  }

  return true;
};

const sendImmediateNotification = async () => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🔔 Thông báo thử nghiệm',
      body: 'Đây là nội dung thông báo gửi ngay!',
    },
    trigger: null,
  });
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    setupPermission();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="modal"
          options={{
            presentation: 'modal',
            title: 'Modal',
          }}
        />
      </Stack>

      <View style={{ padding: 20 }}>
        <Button title="Gửi ngay" onPress={sendImmediateNotification} />
      </View>

      <StatusBar style="auto" />
    </ThemeProvider>
  );
}