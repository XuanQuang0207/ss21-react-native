import * as Notifications from 'expo-notifications';
import React, { useEffect } from 'react';
import { Alert, Button, View } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const scheduleNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Bài học React Native',
        body: 'Nhấn để xem chi tiết sinh viên!',
        data: { id: 'SV001', course: 'React Native' },
      },
      trigger: { seconds: 10 },
    });

    Alert.alert('Đã lên lịch nhắc nhở sau 10 giây.');
  };

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('Người dùng vừa nhấn vào thông báo!');
        console.log('Dữ liệu nhận được:', response.notification.request.content.data);
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Nhắc tôi sau 10 giây" onPress={scheduleNotification} />
    </View>
  );
}