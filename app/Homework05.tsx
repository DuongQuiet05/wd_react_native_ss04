import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework05() {
  const exchangeRate = 26380;
  const [amountVND, setAmountVND] = useState<number>(0);
  const [amountUSD, setAmountUSD] = useState<number>(0);

  const handleVNDChange = (amount: number) => {
    setAmountVND(amount);
    setAmountUSD(amount / exchangeRate);
  };

  const handleUSDChange = (amount: number) => {
    setAmountUSD(amount);
    setAmountVND(amount * exchangeRate);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>B5</Text>
      <View style={styles.section}>
        <Text style={styles.heading}>Chuyển đổi tiền tệ</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Số tiền (VND)</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập số tiền"
          keyboardType="numeric"
          value={amountVND.toString()}
          onChangeText={(text) => handleVNDChange(Number(text))}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Số tiền (USD)</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập số tiền"
          keyboardType="numeric"
          value={amountUSD.toString()}
          onChangeText={(text) => handleUSDChange(Number(text))}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 12,
    fontSize: 16,
    fontWeight: "600",
  },
  section: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 18,
    marginBottom: 8,
    fontWeight: "700",
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    fontWeight: "500",
  },
  input: {
    borderWidth: 2,
    borderColor: "#9CA3AF",
    padding: 8,
    borderRadius: 6,
  },
});
