import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz App</Text>
      <TouchableOpacity
        onPress={() => router.push("/dashboard")}
        style={styles.button}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>Start Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#cdd3f5",
  },
  title: {
    fontSize: 55,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#007BFF",
    fontFamily: "Montserrat-Regular",
  },
  button: {
    backgroundColor: "#eaf5ff",
    paddingHorizontal: 40,
    paddingVertical: 10,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: "#007BFF",
    fontSize: 20,
    fontFamily: "Montserrat-Regular",
  },
});
