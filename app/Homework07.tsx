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

interface Form {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Homework07() {
  const [form, setForm] = useState<Form>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errorForm, setErrorForm] = useState<Form>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (form: Form) => {
    let isValid = true;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setErrorForm({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    if (form.fullName.trim() === "") {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        fullName: "Họ và tên không được để trống",
      }));
    }
    if (form.password.length < 6) {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        password: "Mật khẩu phải có ít nhất 6 ký tự",
      }));
    }
    if (form.email.trim() === "") {
      isValid = false;
      setErrorForm((prev) => ({ ...prev, email: "Email không được để trống" }));
    } else if (!emailRegex.test(form.email)) {
      isValid = false;
      setErrorForm((prev) => ({ ...prev, email: "Email không hợp lệ" }));
    }
    if (form.password !== form.confirmPassword) {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        confirmPassword: "Mật khẩu không khớp",
      }));
    }
    if (isValid) {
      Alert.alert("Tạo tài khoản thành công");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>B7</Text>
      <View>
        <Text style={styles.header}>Tạo tài khoản</Text>

        <View>
          <TextInput
            style={[
              styles.input,
              errorForm.fullName ? styles.inputError : styles.inputNormal,
            ]}
            placeholder="Họ và tên"
            value={form.fullName}
            onChangeText={(text) => setForm({ ...form, fullName: text })}
          />
          {errorForm.fullName !== "" && (
            <Text style={styles.error}>{errorForm.fullName}</Text>
          )}
        </View>

        <View>
          <TextInput
            style={[
              styles.input,
              errorForm.email ? styles.inputError : styles.inputNormal,
            ]}
            placeholder="Email"
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
          />
          {errorForm.email !== "" && (
            <Text style={styles.error}>{errorForm.email}</Text>
          )}
        </View>

        <View>
          <TextInput
            style={[
              styles.input,
              errorForm.password ? styles.inputError : styles.inputNormal,
            ]}
            placeholder="Mật khẩu"
            secureTextEntry
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
          />
          {errorForm.password !== "" && (
            <Text style={styles.error}>{errorForm.password}</Text>
          )}
        </View>

        <View>
          <TextInput
            style={[
              styles.input,
              errorForm.confirmPassword
                ? styles.inputError
                : styles.inputNormal,
            ]}
            placeholder="Xác nhận mật khẩu"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(text) => setForm({ ...form, confirmPassword: text })}
          />
          {errorForm.confirmPassword !== "" && (
            <Text style={styles.error}>{errorForm.confirmPassword}</Text>
          )}
        </View>

        <View style={styles.buttonWrapper}>
          <Pressable onPress={() => handleSubmit(form)} style={styles.button}>
            <Text style={styles.buttonText}>Tạo tài khoản</Text>
          </Pressable>
        </View>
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
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    padding: 10,
    borderWidth: 2,
    borderRadius: 6,
    marginBottom: 8,
  },
  inputNormal: {
    borderColor: "#9CA3AF",
  },
  inputError: {
    borderColor: "#F87171",
  },
  error: {
    color: "#EF4444",
    marginBottom: 12,
  },
  buttonWrapper: {
    alignItems: "center",
    marginTop: 12,
  },
  button: {
    backgroundColor: "#3B82F6",
    paddingVertical: 12,
    borderRadius: 8,
    width: 160,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
