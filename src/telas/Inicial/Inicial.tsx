import React from "react";
import { View, Image, TouchableOpacity, Text } from "react-native";

import { styles } from "./InicialStyle";
import Logo from "../../../assets/pictures/logo.png";

interface Props {
  mudarTela: (tela: string) => void;
}

export function Inicial(props: Props) {
  function handleTela() {
    props.mudarTela("formulario");
  }

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} />
      <TouchableOpacity style={styles.botao} onPress={handleTela}>
        <Text style={styles.textoBotao}>Enviar localização</Text>
      </TouchableOpacity>
    </View>
  );
}
