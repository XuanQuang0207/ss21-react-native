import * as Notifications from 'expo-notifications';
import React from 'react';
import { Button, View } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🔔 Thông báo thử nghiệm',
        body: 'Đây là thông báo cục bộ gửi ngay!',
      },
      trigger: null,
    });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Gửi ngay" onPress={sendNotification} />
    </View>
  );
}