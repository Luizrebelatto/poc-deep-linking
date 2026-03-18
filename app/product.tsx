import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ProductScreen() {
  const params = useLocalSearchParams();

  return (
    <View style={styles.content}>
      <Text style={styles.title}>Product Screen</Text>
      <Text style={styles.params}>{JSON.stringify(params, null, 2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  params: {
    fontSize: 14,
    color: "#888",
  },
});
