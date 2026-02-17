import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';

const ScoreBoard = ({ groups, onAddPoint }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>PLACAR</Text>
            <View style={styles.boardRow}>
                {/* Grupo 1 */}
                <View style={[styles.card, styles.card1]}>
                    <View style={styles.info}>
                        <Text style={styles.groupEmoji}>🔴</Text>
                        <Text style={styles.name} numberOfLines={1}>{groups[0]?.name}</Text>
                        <Text style={styles.score}>{groups[0]?.score || 0}</Text>
                        <Text style={styles.scoreLabel}>pontos</Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.pointButton, styles.pointButton1]}
                        onPress={() => onAddPoint(groups[0]?.id)}
                    >
                        <Plus color="#000" size={18} />
                        <Text style={styles.btnText}>+1</Text>
                    </TouchableOpacity>
                </View>

                {/* VS */}
                <View style={styles.vsContainer}>
                    <Text style={styles.vsText}>VS</Text>
                </View>

                {/* Grupo 2 */}
                <View style={[styles.card, styles.card2]}>
                    <View style={styles.info}>
                        <Text style={styles.groupEmoji}>🔵</Text>
                        <Text style={styles.name} numberOfLines={1}>{groups[1]?.name}</Text>
                        <Text style={styles.score}>{groups[1]?.score || 0}</Text>
                        <Text style={styles.scoreLabel}>pontos</Text>
                    </View>
                    <TouchableOpacity
                        style={[styles.pointButton, styles.pointButton2]}
                        onPress={() => onAddPoint(groups[1]?.id)}
                    >
                        <Plus color="#000" size={18} />
                        <Text style={styles.btnText}>+1</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 10,
        paddingHorizontal: 15,
    },
    headerTitle: {
        color: '#555',
        marginLeft: 5,
        marginBottom: 10,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    boardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    card: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        padding: 15,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1.5,
    },
    card1: {
        borderColor: '#FF4444',
        backgroundColor: 'rgba(255, 68, 68, 0.08)',
        marginRight: 5,
    },
    card2: {
        borderColor: '#4488FF',
        backgroundColor: 'rgba(68, 136, 255, 0.08)',
        marginLeft: 5,
    },
    info: {
        alignItems: 'center',
        marginBottom: 10,
    },
    groupEmoji: {
        fontSize: 24,
        marginBottom: 5,
    },
    name: {
        fontSize: 14,
        color: '#CCC',
        fontWeight: 'bold',
        marginBottom: 5,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    score: {
        fontSize: 36,
        color: '#FFF',
        fontWeight: '900',
    },
    scoreLabel: {
        fontSize: 11,
        color: '#666',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    vsContainer: {
        marginHorizontal: 8,
    },
    vsText: {
        color: '#FF007F',
        fontSize: 18,
        fontWeight: '900',
        fontStyle: 'italic',
    },
    pointButton: {
        width: '100%',
        padding: 10,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pointButton1: {
        backgroundColor: '#FF6666',
    },
    pointButton2: {
        backgroundColor: '#6699FF',
    },
    btnText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 14,
        marginLeft: 5,
    },
});

export default ScoreBoard;
