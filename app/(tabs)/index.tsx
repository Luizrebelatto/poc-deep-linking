import { createURL, useLinkingURL } from "expo-linking";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const redirectUrl = useLinkingURL();
  const url = createURL("product", {});

  console.log(url);
  return (
    <View style={styles.content}>
      <Text style={{ textAlign: "center" }}>{redirectUrl}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    flex: 1,
  },
});
