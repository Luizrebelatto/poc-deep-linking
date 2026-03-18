import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.content}>
      <Text style={{ textAlign: "center" }}>Hello World</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    flex: 1,
  },
});
