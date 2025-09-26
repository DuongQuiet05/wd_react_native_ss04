import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface ProductItemProps {
    name: string;
    price: number;
    handleAddToCart?: () => void;
}

export default function ProductItem({
    name,
    price,
    handleAddToCart,
}: ProductItemProps) {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.price}>{price.toLocaleString('vi-VN')} đ</Text>
            </View>
            <View>
                <Pressable onPress={() => handleAddToCart?.()} style={styles.button}>
                    <Text style={styles.buttonText}>Thêm vào giỏ</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 2,
        borderColor: '#D1D5DB',
        margin: 8,
        padding: 8,
        borderRadius: 8,
    },
    name: {
        fontWeight: '600',
    },
    price: {
        color: '#4B5563',
    },
    button: {
        backgroundColor: '#3B82F6',
        padding: 8,
        borderRadius: 8,
        alignItems: 'center',
        margin: 8,
        width: 120,
    },
    buttonText: {
        color: '#fff',
    },
});
