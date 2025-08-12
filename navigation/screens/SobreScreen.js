import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const SobreScreen = () => {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.title}>Sobre Palavras aleatorias</Text>
                <Text style={styles.subtitle}>Mais palavras mais aleatorias ainda.</Text>
            </View>
            <Image
                source={require('../../assets/imgs/562.png')}
                style={styles.section}
                resizeMode="contain"
            />
            <View style={styles.section}>
                <Text style={styles.content}>aqui tem mais palavras .</Text>
                <Text style={styles.content}>e aqui tambem,dito isso.</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 30,
    },
    section: {
        marginBottom: 24,
    },
    title: {
        display: 'flex',
        alingItens: 'center',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#555',
    },
    content: {
        fontSize: 14,
        color: '#333',
        marginBottom: 6,
    },
});

export default SobreScreen;