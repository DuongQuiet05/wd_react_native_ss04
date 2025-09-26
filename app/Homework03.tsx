import { Lightbulb, LightbulbOff } from "lucide-react-native";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Homework03() {
  const [isBulbOn, setIsBulbOn] = useState(false);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>B3</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          {isBulbOn ? (
            <LightbulbOff color="gray" size={80} />
          ) : (
            <Lightbulb color="yellow" size={80} />
          )}
        </View>
        <Pressable style={styles.button} onPress={() => setIsBulbOn(!isBulbOn)}>
          <Text style={styles.buttonText}>
            {isBulbOn ? "Bật đèn" : "Tắt đèn"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  content: {
    alignItems: "center",
  },
  iconWrapper: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
