import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const WordDisplay = ({ word }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>PALAVRA DO MOMENTO</Text>
            <View style={styles.wordContainer}>
                <Text style={styles.word}>{word || "?"}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 30,
        width: '100%',
    },
    label: {
        fontSize: 14,
        color: '#7D3C98', // Roxo Neon
        letterSpacing: 2,
        marginBottom: 15,
        fontWeight: 'bold',
    },
    wordContainer: {
        borderWidth: 3,
        borderColor: '#FFE01B', // Neon Yellow
        paddingVertical: 30,
        paddingHorizontal: 20,
        borderRadius: 20,
        width: '90%',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 224, 27, 0.05)',
        shadowColor: '#FFE01B',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 15,
        elevation: 10,
    },
    word: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        textTransform: 'uppercase',
        textShadowColor: 'rgba(255, 224, 27, 0.8)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
});

export default WordDisplay;
