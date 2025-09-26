import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Homework04() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = (email: string, password: string) => {
    Alert.alert(
      "Thông tin đăng nhập",
      `Email: ${email}\nPassword: ${password}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>B4</Text>
      <View>
        <View>
          <Text style={styles.header}>Đăng nhập</Text>
        </View>
        <View>
          <TextInput
            placeholder="Nhập email"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            placeholder="Nhập mật khẩu"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Pressable
            onPress={() => handleLogin(email, password)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Đăng nhập</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    margin: 10,
    fontSize: 16,
  },
  header: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    borderWidth: 2,
    borderColor: "#ef4444",
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 8,
    borderRadius: 6,
  },
  buttonWrapper: {
    alignItems: "center",
  },
  button: {
    backgroundColor: "#3b82f6",
    margin: 16,
    paddingVertical: 12,
    borderRadius: 8,
    width: 100,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
