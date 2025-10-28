import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import React, { useEffect, useState } from "react";
import { Alert, Button, Platform, Text, View } from "react-native";

async function registerForPushNotificationsAsync() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Thông báo chung",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== "granted") {
    Alert.alert("Không có quyền gửi thông báo!");
    return null;
  }

  const oldToken = await AsyncStorage.getItem("expoPushToken");

  const tokenData = await Notifications.getExpoPushTokenAsync();
  const newToken = tokenData.data;

  console.log("🔑 Token mới:", newToken);

  if (oldToken === newToken) {
    console.log("✅ Token không thay đổi, không cần cập nhật.");
  } else {
    console.log("🆕 Token thay đổi hoặc chưa lưu. Cập nhật AsyncStorage...");
    await AsyncStorage.setItem("expoPushToken", newToken);

    console.log("📤 Gửi token mới lên server:", newToken);
  }

  return newToken;
}

export default function App() {
  const [expoPushToken, setExpoPushToken] = useState("");

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => {
      if (token) setExpoPushToken(token);
    });
  }, []);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>Expo Push Token:</Text>
      <Text selectable style={{ color: "blue", marginBottom: 20 }}>
        {expoPushToken || "Đang lấy token..."}
      </Text>
      <Button
        title="Làm mới token thủ công"
        onPress={async () => {
          await AsyncStorage.removeItem("expoPushToken");
          const token = await registerForPushNotificationsAsync();
          if (token) setExpoPushToken(token);
        }}
      />
    </View>
  );
}