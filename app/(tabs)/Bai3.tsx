import * as Notifications from 'expo-notifications';
import React from 'react';
import { Alert, Button, View } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function Bai3() {
  const requestPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Không có quyền gửi thông báo!');
      return false;
    }
    return true;
  };

  const handleScheduleNotification = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Nhắc nhở!',
        body: 'Đây là thông báo sau 10 giây bạn đã lên lịch.',
      },
      trigger: { seconds: 10 },
    });

    Alert.alert('Đã lên lịch nhắc nhở.');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Nhắc tôi sau 10 giây" onPress={handleScheduleNotification} />
    </View>
  );
}