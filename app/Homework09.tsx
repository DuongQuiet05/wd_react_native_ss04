import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Homework09() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    address: "",
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      Alert.alert("Hoàn tất", JSON.stringify(formData, null, 2));
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bước {step} / 3</Text>

      {step === 1 && (
        <View style={styles.gap}>
          <TextInput
            style={styles.input}
            placeholder="Tên"
            value={formData.name}
            onChangeText={(text) => handleChange("name", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Tuổi"
            keyboardType="numeric"
            value={formData.age}
            onChangeText={(text) => handleChange("age", text)}
          />
        </View>
      )}

      {step === 2 && (
        <View style={styles.gap}>
          <TextInput
            style={styles.input}
            placeholder="Số điện thoại"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text) => handleChange("phone", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Địa chỉ"
            value={formData.address}
            onChangeText={(text) => handleChange("address", text)}
          />
        </View>
      )}

      {step === 3 && (
        <View style={styles.summary}>
          <Text style={styles.summaryText}>Tên: {formData.name}</Text>
          <Text style={styles.summaryText}>Tuổi: {formData.age}</Text>
          <Text style={styles.summaryText}>SĐT: {formData.phone}</Text>
          <Text style={styles.summaryText}>Địa chỉ: {formData.address}</Text>
        </View>
      )}

      <View style={styles.buttonRow}>
        {step > 1 ? (
          <Pressable
            style={[styles.button, styles.backButton]}
            onPress={handleBack}
          >
            <Text style={styles.buttonText}>Quay lại</Text>
          </Pressable>
        ) : (
          <View />
        )}

        <Pressable
          style={[styles.button, styles.nextButton]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {step === 3 ? "Hoàn tất" : "Tiếp theo"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  gap: {
    gap: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 8,
  },
  summary: {
    gap: 8,
  },
  summaryText: {
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  backButton: {
    backgroundColor: "#9CA3AF",
  },
  nextButton: {
    backgroundColor: "#3B82F6",
  },
  buttonText: {
    color: "#fff",
  },
});
