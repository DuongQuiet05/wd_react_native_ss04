import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type UserInfoCardProps = {
    name: string;
    avatarUrl: string;
    email: string;
};

export default function UserInfoCard({
    name,
    avatarUrl,
    email,
}: UserInfoCardProps) {
    return (
        <View style={styles.container}>
            <View>
                <Image
                    source={{ uri: avatarUrl }}
                    style={styles.avatar}
                />
            </View>
            <View>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.email}>{email}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 9999,
    },
    name: {
        fontWeight: 'bold',
    },
    email: {
        fontSize: 12,
        color: '#6B7280',
    },
});
