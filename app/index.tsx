import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Homework01 from "./Homework01";
import Homework02 from "./Homework02";
import Homework03 from "./Homework03";
import Homework04 from "./Homework04";
import Homework05 from "./Homework05";
import Homework06 from "./Homework06";
import Homework07 from "./Homework07";
import Homework08 from "./Homework08";
import Homework09 from "./Homework09";

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.body}
        nestedScrollEnabled
        showsVerticalScrollIndicator
        keyboardShouldPersistTaps="handled"
      >
        <SectionItem title="Homework01">
          <Homework01 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework02">
          <Homework02 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework03">
          <Homework03 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework04">
          <Homework04 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework05">
          <Homework05 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework06">
          <Homework06 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework07">
          <Homework07 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework08">
          <Homework08 />
        </SectionItem>
        <Hr />

        <SectionItem title="Homework09">
          <Homework09 />
        </SectionItem>
        <Hr />

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Hr() {
  return <View style={styles.hr} />;
}

function SectionItem({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  scroll: { flex: 1 },
  body: { padding: 16 },
  section: { marginBottom: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },
  sectionBody: { backgroundColor: "#FFFFFF" },
  hr: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#D1D5DB",
    marginVertical: 16,
  },
});
