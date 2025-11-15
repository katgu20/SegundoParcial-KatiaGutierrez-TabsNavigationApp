import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Profile() {
  return (
    <LinearGradient
      colors={["#545157ff", "#6c6f73ff"]}
      style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
    >
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "white" }}>
        Mi Perfil - Katia Micaela Gutierrez Vera
      </Text>

      <View style={{ width: 180, height: 3, backgroundColor: "white", marginVertical: 15 }} />

      <Text style={{ fontSize: 18, color: "white" }}>
        Email: katymica1@gmail.com
      </Text>

      <Text style={{ fontSize: 18, color: "white", marginTop: 5 }}>
        Carrera: Ingeniería en Informática
      </Text>
    </LinearGradient>
  );
}

