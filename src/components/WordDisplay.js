import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Eye } from 'lucide-react-native';

const WordDisplay = ({ word, onShowExamples }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>PALAVRA DO MOMENTO</Text>
            <View style={styles.wordContainer}>
                <Text style={styles.word}>{word || "?"}</Text>
            </View>
            {word && onShowExamples && (
                <TouchableOpacity style={styles.examplesButton} onPress={onShowExamples}>
                    <Eye color="#FFE01B" size={18} />
                    <Text style={styles.examplesButtonText}>Ver exemplos de músicas</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 15,
        width: '100%',
    },
    label: {
        fontSize: 14,
        color: '#7D3C98',
        letterSpacing: 2,
        marginBottom: 15,
        fontWeight: 'bold',
    },
    wordContainer: {
        borderWidth: 3,
        borderColor: '#FFE01B',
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
    examplesButton: {
        marginTop: 15,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 224, 27, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 224, 27, 0.3)',
        gap: 8,
    },
    examplesButtonText: {
        color: '#FFE01B',
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default WordDisplay;
