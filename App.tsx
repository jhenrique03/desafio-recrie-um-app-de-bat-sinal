import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Formulario } from "./src/telas/Formulario/Formulario";
import { Inicial } from "./src/telas/Inicial/Inicial";
import { useState } from "react";

export default function App() {
  const [tela, setTela] = useState("inicial");

  return (
    <View style={styles.container}>
      {tela === "inicial" ? (
        <Inicial mudarTela={setTela} />
      ) : (
        <Formulario mudarTela={setTela} />
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
