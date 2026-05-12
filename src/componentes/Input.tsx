import React from "react";
import { TextInput, View } from "react-native";

import { styles } from "./InputStyle";

interface InputProps {
  placeholder: string;
}

export function Input(props: InputProps) {
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder={props.placeholder} />
    </View>
  );
}
