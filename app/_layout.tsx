import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Cấu hình cách thông báo hiển thị khi app đang chạy (foreground)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, // Cho phép hiển thị biểu ngữ/banner
    shouldPlaySound: false, // Tùy chọn: Có phát âm thanh không
    shouldSetBadge: false, // Tùy chọn: Có hiển thị huy hiệu trên icon app không
  }),
});

// xin quyền
const setupPermission = async ()=>{
  const { status } = await Notifications.getPermissionsAsync();

  if (status !== PermissionStatus.GRANTED) {
    Alert.alert("Lỗi", "Bạn đã từ chối quyền nhận thông báo!")
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
