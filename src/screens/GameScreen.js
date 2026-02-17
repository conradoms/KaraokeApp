import React, { useState, useRef, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAudioPlayer } from 'expo-audio';
import { words } from '../data/words';
import ScoreBoard from '../components/ScoreBoard';
import WordDisplay from '../components/WordDisplay';
import CountdownTimer from '../components/CountdownTimer';
import SongExamplesModal from '../components/SongExamplesModal';
import { Mic, RefreshCw, LogOut } from 'lucide-react-native';

const beepSource = require('../../assets/beep.mp3');

const GameScreen = ({ groups, includeEnglish, onUpdateGroups, onExit }) => {
    const [currentWordObj, setCurrentWordObj] = useState(null);
    const [gameActive, setGameActive] = useState(false);
    const [timerRunning, setTimerRunning] = useState(false);
    const [showSongModal, setShowSongModal] = useState(false);

    // Histórico para evitar repetições (toda a partida)
    const [usedWords, setUsedWords] = useState([]);

    // Audio player para o beep
    const player = useAudioPlayer(beepSource);

    const getWordPool = useCallback(() => {
        let pool = [...words.pt];
        if (includeEnglish) {
            pool = [...pool, ...words.en];
        }
        return pool;
    }, [includeEnglish]);

    const generateWord = () => {
        const fullPool = getWordPool();

        // Filtra palavras já usadas nesta partida
        const availableWords = fullPool.filter(
            w => !usedWords.includes(w.palavra)
        );

        // Se acabaram as palavras, reseta
        let pool = availableWords;
        if (availableWords.length === 0) {
            setUsedWords([]);
            pool = fullPool;
        }

        const randomIndex = Math.floor(Math.random() * pool.length);
        const wordObj = pool[randomIndex];

        setCurrentWordObj(wordObj);
        setGameActive(true);
        setTimerRunning(true);

        // Registra palavra como usada
        setUsedWords(prev => [...prev, wordObj.palavra]);
    };

    const handleAddPoint = (groupId) => {
        const updatedGroups = groups.map(g => {
            if (g.id === groupId) {
                return { ...g, score: g.score + 1 };
            }
            return g;
        });
        onUpdateGroups(updatedGroups);

        // Reseta a rodada
        resetRound();
    };

    const resetRound = () => {
        setGameActive(false);
        setTimerRunning(false);
        setCurrentWordObj(null);
        setShowSongModal(false);
    };

    const handleTimeUp = async () => {
        setTimerRunning(false);
        try {
            player.seekTo(0);
            player.play();
        } catch (e) {
            console.log('Erro ao tocar beep:', e);
        }
    };

    const handleSkip = () => {
        resetRound();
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
                groups={groups}
                onAddPoint={handleAddPoint}
            />

            <View style={styles.mainArea}>
                {gameActive ? (
                    <View style={styles.activeGameContainer}>
                        <WordDisplay
                            word={currentWordObj?.palavra}
                            onShowExamples={() => setShowSongModal(true)}
                        />

                        <CountdownTimer
                            isRunning={timerRunning}
                            onTimeUp={handleTimeUp}
                        />

                        <Text style={styles.instructionText}>
                            Quem cantar primeiro ganha o ponto!{'\n'}
                            Toque no +1 do grupo vencedor.
                        </Text>

                        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                            <Text style={styles.skipButtonText}>Pular Rodada</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.placeholder}>
                        <Mic color="#333" size={60} />
                        <Text style={styles.placeholderText}>
                            Preparados para a batalha?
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

            <SongExamplesModal
                visible={showSongModal}
                onClose={() => setShowSongModal(false)}
                word={currentWordObj?.palavra}
                songs={currentWordObj?.musicas}
            />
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
        marginBottom: 15,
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
        marginTop: 15,
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 22,
    },
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#555',
        marginTop: 15,
        marginBottom: 10,
        textAlign: 'center',
    },
    subPlaceholderText: {
        fontSize: 16,
        color: '#444',
    },
    controls: {
        padding: 25,
        paddingBottom: 40,
        justifyContent: 'flex-end',
    },
    generateButton: {
        backgroundColor: '#00E5FF',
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
        marginTop: 20,
        padding: 10,
    },
    skipButtonText: {
        color: '#555',
        textDecorationLine: 'underline',
    },
});

export default GameScreen;
