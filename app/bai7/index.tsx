import * as Notifications from "expo-notifications";
import { Alert, Button, View } from "react-native";

export default function HomeScreen() {
  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📦 Xem chi tiết sản phẩm",
        body: "Nhấn để xem chi tiết Item 123",
        data: { screen: "Details", itemId: 123 }, 
      },
      trigger: null, 
    });

    Alert.alert("Thông báo", "Đã gửi thông báo ngay lập tức!");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button title="Gửi thông báo" onPress={sendNotification} />
    </View>
  );
}