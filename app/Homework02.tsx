import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Homework02() {
  const [num, setNum] = useState<number>(0);

  return (
    <View
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.number}>{num}</Text>
      <View style={styles.row}>
        <Pressable style={styles.button} onPress={() => setNum(num + 1)}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => setNum(num - 1)}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  number: {
    fontWeight: "900",
    fontSize: 75,
  },
  row: {
    flexDirection: "row",
  },
  button: {
    backgroundColor: "#2563EB",
    width: 75,
    height: 75,
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  buttonText: {
    fontWeight: "900",
    fontSize: 55,
    color: "#fff",
    textAlign: "center",
  },
});
