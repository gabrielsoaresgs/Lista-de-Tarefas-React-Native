import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Tags() {
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <Text style={styles.textodaTag}>Texto da tag</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#c62a2a",
    borderRadius: 5,
    padding: 4,
  },
  textodaTag: {
    color: "#fff",
    fontWeight: "bold",
    
  },
});
