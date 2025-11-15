import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Two() {
  return (
    <LinearGradient
      colors={["#545157ff", "#6c6f73ff"]}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "white" }}>
        Explorar - Katia Micaela Gutierrez Vera
      </Text>

      <View style={{ width: 150, height: 3, backgroundColor: "white", marginVertical: 15 }} />

      <Text style={{ fontSize: 18, color: "white" }}>
        Aqui puedo explorar contenido
      </Text>
    </LinearGradient>
  );
}


