import * as Notifications from 'expo-notifications';
import React, { useEffect } from 'react';
import { Alert, Button, Platform, View } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function registerForPushNotificationsAsync() {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('Lỗi', 'Không có quyền nhận thông báo!');
    return;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('reminders', {
      name: 'Nhắc nhở',
      importance: Notifications.AndroidImportance.HIGH,
    });

    await Notifications.setNotificationChannelAsync('news', {
      name: 'Tin tức',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  console.log('Expo Push Token:', token);

  return token;
}

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  const scheduleNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '⏰ Nhắc nhở học bài!',
        body: 'Đừng quên xem lại bài học React Native hôm nay nhé.',
        data: { id: 'SV001', course: 'React Native' },
        channelId: 'reminders', 
      },
      trigger: { seconds: 10 },
    });

    Alert.alert('Thông báo', 'Đã lên lịch nhắc nhở sau 10 giây.');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Nhắc tôi sau 10 giây" onPress={scheduleNotification} />
    </View>
  );
}