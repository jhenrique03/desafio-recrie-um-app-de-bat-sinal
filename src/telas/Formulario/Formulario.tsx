import React from "react";
import { View, Image, TouchableOpacity, Text } from "react-native";

import { styles } from "./FormularioStyle";

import Logo from "../../../assets/pictures/logo.png";
import { Input } from "../../componentes/Input";

interface Props {
  mudarTela: (tela: string) => void;
}

export function Formulario(props: Props) {
  function handleTela() {
    props.mudarTela("inicial");
  }

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} />
      <Input placeholder="Digite seu nome" />
      <Input placeholder="Telefone" />
      <Input placeholder="E-mail" />
      <TouchableOpacity style={styles.botao} onPress={handleTela}>
        <Text style={styles.textoBotao}>Enviar localização</Text>
      </TouchableOpacity>
    </View>
  );
}
