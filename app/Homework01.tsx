import UserInfoCard from "@/components/UserInfoCard";
import React from "react";
import { View } from "react-native";

export default function Homework01() {
  return (
    <>
      <View>
        <UserInfoCard
          name="Tran Van An"
          avatarUrl="https://i.pravatar.cc/150?u=1"
          email="tran.an@example.com"
        />

        <UserInfoCard
          name="Ly Thi Binh"
          avatarUrl="https://i.pravatar.cc/150?u=2"
          email="lybinh@example.com"
        />
      </View>
    </>
  );
}
