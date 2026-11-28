import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Pressable } from "react-native";
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SIGMA Mantenimiento</Text>
      <Text>Entorno instalado correctamente</Text>
      <Pressable style={styles.button} onPress={() => alert("Funciona!!!")}>
        <Text style={styles.buttonText}>Verificar</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    padding: 24,
  },
  title: { fontSize: 26, fontWeight: "bold" },
  button: {
    backgroundColor: "#1F4E78",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: { color: "white", fontWeight: "600" },
});
