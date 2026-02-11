import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';

const ScoreBoard = ({ participants, onAddPoint, currentGeneratorId }) => {
    const renderItem = ({ item }) => {
        const isGenerator = item.id === currentGeneratorId;

        return (
            <View style={[styles.card, isGenerator && styles.generatorCard]}>
                <View style={styles.info}>
                    {isGenerator && <Text style={styles.generatorLabel}>VEZ DE GERAR</Text>}
                    <Text style={[styles.name, isGenerator && styles.activeText]}>{item.name}</Text>
                    <Text style={styles.score}>{item.score} pts</Text>
                </View>

                <TouchableOpacity
                    style={styles.pointButton}
                    onPress={() => onAddPoint(item.id)}
                >
                    <Plus color="#000" size={20} />
                    <Text style={styles.btnText}>+1</Text>
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>PLACAR</Text>
            <FlatList
                data={participants}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20,
    },
    headerTitle: {
        color: '#555',
        marginLeft: 20,
        marginBottom: 10,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingRight: 10,
    },
    card: {
        backgroundColor: '#1E1E1E',
        padding: 15,
        borderRadius: 15,
        marginRight: 15,
        minWidth: 140,
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#333',
    },
    generatorCard: {
        borderColor: '#00E5FF',
        backgroundColor: 'rgba(0, 229, 255, 0.1)',
    },
    info: {
        marginBottom: 15,
    },
    generatorLabel: {
        fontSize: 10,
        color: '#00E5FF',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    name: {
        fontSize: 16,
        color: '#CCC',
        fontWeight: 'bold',
        marginBottom: 5,
    },
    score: {
        fontSize: 24,
        color: '#FFF',
        fontWeight: 'bold',
    },
    activeText: {
        color: '#FFF',
    },
    pointButton: {
        backgroundColor: '#FFE01B',
        padding: 8,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
        marginLeft: 5,
    },
});

export default ScoreBoard;
