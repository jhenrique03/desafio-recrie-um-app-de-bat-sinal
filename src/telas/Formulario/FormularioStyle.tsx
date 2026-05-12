import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderColor: "black",
    borderWidth: 1,
    flexDirection: "column",
    alignItems: "stretch",
    flex: 1,
  },
  logo: {
    borderColor: "green",
    borderWidth: 1,
    width: 80,
    height: 80,
    margin: 20,
    marginTop: 80,
  },
  botao: {
    backgroundColor: "#373737",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 5,
    margin: 20,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});
