import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { words } from '../data/words';
import ScoreBoard from '../components/ScoreBoard';
import WordDisplay from '../components/WordDisplay';
import { Mic, RefreshCw, LogOut } from 'lucide-react-native';

const GameScreen = ({ participants, language, onUpdateParticipants, onExit }) => {
    const [currentWord, setCurrentWord] = useState('');
    const [generatorIndex, setGeneratorIndex] = useState(0);
    const [gameActive, setGameActive] = useState(false);

    // Histórico para evitar repetições
    const [wordHistory, setWordHistory] = useState([]);

    const currentGenerator = participants[generatorIndex];

    const generateWord = () => {
        // Seleciona a lista baseada no idioma
        const wordList = words[language];

        // Filtra palavras que não estão no histórico recente
        const availableWords = wordList.filter(w => !wordHistory.includes(w));

        // Se acabarem as palavras "frescas", limpa parcialmente o histórico
        let pool = availableWords;
        if (availableWords.length === 0) {
            setWordHistory([]); // Reset drástico ou poderia ser parcial
            pool = wordList;
        }

        const randomIndex = Math.floor(Math.random() * pool.length);
        const newWord = pool[randomIndex];

        setCurrentWord(newWord);
        setGameActive(true);

        // Atualiza histórico (mantém últimas 30)
        setWordHistory(prev => {
            const newHistory = [...prev, newWord];
            if (newHistory.length > 30) {
                return newHistory.slice(newHistory.length - 30);
            }
            return newHistory;
        });
    };

    const handleAddPoint = (participantId) => {
        const updatedParticipants = participants.map(p => {
            if (p.id === participantId) {
                return { ...p, score: p.score + 1 };
            }
            return p;
        });
        onUpdateParticipants(updatedParticipants);

        // Avança para o próximo gerador e reseta a palavra
        nextTurn();
    };

    const nextTurn = () => {
        setGameActive(false);
        setCurrentWord('');
        setGeneratorIndex((prev) => (prev + 1) % participants.length);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#121212" />

            <View style={styles.header}>
                <TouchableOpacity onPress={onExit} style={styles.exitButton}>
                    <LogOut color="#FF007F" size={24} />
                </TouchableOpacity>
                <Text style={styles.title}>KARAOKE BATTLE</Text>
                <Mic color="#FF007F" size={32} />
            </View>

            <ScoreBoard
                participants={participants}
                onAddPoint={handleAddPoint}
                currentGeneratorId={currentGenerator?.id}
            />

            <View style={styles.mainArea}>
                {gameActive ? (
                    <View style={styles.activeGameContainer}>
                        <WordDisplay word={currentWord} />
                        <Text style={styles.instructionText}>
                            Quem cantar primeiro ganha o ponto!
                            Toque no +1 do vencedor.
                        </Text>
                        <TouchableOpacity style={styles.skipButton} onPress={nextTurn}>
                            <Text style={styles.skipButtonText}>Pular Rodada</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.placeholder}>
                        <Text style={styles.placeholderText}>
                            Vez de <Text style={styles.highlight}>{currentGenerator?.name}</Text>
                        </Text>
                        <Text style={styles.subPlaceholderText}>
                            Toque em "Gerar Palavra" para começar
                        </Text>
                    </View>
                )}
            </View>

            <View style={styles.controls}>
                {!gameActive && (
                    <TouchableOpacity style={styles.generateButton} onPress={generateWord}>
                        <RefreshCw color="#000" size={24} />
                        <Text style={styles.generateButtonText}>GERAR PALAVRA</Text>
                    </TouchableOpacity>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
        marginBottom: 20,
    },
    exitButton: {
        padding: 5,
    },
    title: {
        fontSize: 20,
        fontWeight: '900',
        color: '#FFF',
        letterSpacing: 2,
        fontStyle: 'italic',
    },
    mainArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    activeGameContainer: {
        width: '100%',
        alignItems: 'center',
    },
    instructionText: {
        color: '#AAA',
        marginTop: 20,
        fontSize: 14,
        textAlign: 'center',
    },
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#888',
        marginBottom: 10,
        textAlign: 'center',
    },
    highlight: {
        color: '#00E5FF',
        textTransform: 'uppercase',
    },
    subPlaceholderText: {
        fontSize: 16,
        color: '#555',
    },
    controls: {
        padding: 30,
        paddingBottom: 50,
        justifyContent: 'flex-end',
    },
    generateButton: {
        backgroundColor: '#00E5FF', // Cyan
        paddingVertical: 20,
        borderRadius: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#00E5FF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 5,
    },
    generateButtonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 20,
        marginLeft: 10,
    },
    skipButton: {
        marginTop: 30,
        padding: 10,
    },
    skipButtonText: {
        color: '#555',
        textDecorationLine: 'underline',
    },
});

export default GameScreen;
