import * as Notifications from "expo-notifications";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { Alert } from "react-native";

export default function RootLayout() {
  const router = useRouter();

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;
        console.log("📩 Dữ liệu từ thông báo:", data);

        if (data.screen === "Details") {
          router.push({
            pathname: "/details",
            params: { id: data.itemId },
          });
        } else {
          Alert.alert("Thông báo", "Không có màn hình phù hợp!");
        }
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Trang chủ" }} />
      <Stack.Screen name="details" options={{ title: "Chi tiết" }} />
    </Stack>
  );
}