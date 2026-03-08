import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, Play, Music, Info } from 'lucide-react-native';
import AdBanner from '../components/AdBanner';
import AboutModal from '../components/AboutModal';
import appConfig from '../../app.json';

const SetupScreen = ({ onStartGame, onOpenTutorial }) => {
    const [group1Name, setGroup1Name] = useState('');
    const [group2Name, setGroup2Name] = useState('');
    const [showAbout, setShowAbout] = useState(false);

    const version = appConfig.expo.version;
    const handleStart = () => {
        if (!group1Name.trim() || !group2Name.trim()) {
            Alert.alert("Quase lá!", "Preencha o nome dos dois grupos para começar.");
            return;
        }
        if (group1Name.trim().toLowerCase() === group2Name.trim().toLowerCase()) {
            Alert.alert("Ops!", "Os grupos precisam ter nomes diferentes.");
            return;
        }

        const groups = [
            { id: '1', name: group1Name.trim(), score: 0 },
            { id: '2', name: group2Name.trim(), score: 0 },
        ];
        onStartGame(groups);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onOpenTutorial} style={styles.helpButton}>
                        <Users color="#00E5FF" size={40} />
                    </TouchableOpacity>
                    <Text style={styles.title}>KARAOKE BATTLE</Text>
                    <Text style={styles.subtitle}>Monte seus dois times!</Text>
                    <TouchableOpacity onPress={onOpenTutorial} style={styles.helpTextContainer}>
                        <Text style={styles.helpText}>Ajuda / Tutorial</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setShowAbout(true)} style={styles.aboutButton}>
                        <Info color="#FFE01B" size={18} />
                        <Text style={styles.aboutText}>Sobre o App</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.groupsContainer}>
                    <View style={styles.groupInputWrapper}>
                        <Text style={styles.groupLabel}>🔴 GRUPO 1</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nome do grupo"
                            placeholderTextColor="#666"
                            value={group1Name}
                            onChangeText={setGroup1Name}
                            returnKeyType="next"
                        />
                    </View>

                    <Text style={styles.vsText}>VS</Text>

                    <View style={styles.groupInputWrapper}>
                        <Text style={styles.groupLabel}>🔵 GRUPO 2</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nome do grupo"
                            placeholderTextColor="#666"
                            value={group2Name}
                            onChangeText={setGroup2Name}
                            returnKeyType="done"
                        />
                    </View>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[
                            styles.startButton,
                            (!group1Name.trim() || !group2Name.trim()) && styles.disabledButton,
                        ]}
                        onPress={handleStart}
                        disabled={!group1Name.trim() || !group2Name.trim()}
                    >
                        <Play color="#000" size={24} fill="#000" />
                        <Text style={styles.startButtonText}>INICIAR BATALHA</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <AboutModal
                visible={showAbout}
                onClose={() => setShowAbout(false)}
                version={version}
            />
            <AdBanner />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    header: {
        alignItems: 'center',
        marginVertical: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFF',
        marginTop: 10,
        letterSpacing: 3,
        fontStyle: 'italic',
    },
    subtitle: {
        fontSize: 16,
        color: '#888',
        marginTop: 5,
    },
    helpButton: {
        padding: 5,
    },
    helpTextContainer: {
        marginTop: 10,
        padding: 5,
    },
    helpText: {
        color: '#00E5FF',
        fontSize: 14,
        textDecorationLine: 'underline',
    },
    aboutButton: {
        marginTop: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(255, 224, 27, 0.1)',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 224, 27, 0.3)',
    },
    aboutText: {
        color: '#FFE01B',
        fontSize: 14,
        fontWeight: 'bold',
    },
    groupsContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    groupInputWrapper: {
        width: '100%',
        marginBottom: 10,
    },
    groupLabel: {
        color: '#CCC',
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 8,
        letterSpacing: 1,
    },
    input: {
        backgroundColor: '#1E1E1E',
        color: '#FFF',
        padding: 15,
        borderRadius: 12,
        fontSize: 18,
        borderWidth: 1,
        borderColor: '#333',
    },
    vsText: {
        color: '#FF007F',
        fontSize: 32,
        fontWeight: '900',
        fontStyle: 'italic',
        marginVertical: 15,
        textShadowColor: 'rgba(255, 0, 127, 0.6)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    toggleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1A1A1A',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#333',
        marginBottom: 20,
        gap: 10,
    },
    toggleLabel: {
        color: '#CCC',
        fontSize: 16,
        flex: 1,
    },
    footer: {
        paddingVertical: 10,
    },
    startButton: {
        backgroundColor: '#FFE01B',
        paddingVertical: 18,
        borderRadius: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#FFE01B',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
        elevation: 5,
    },
    disabledButton: {
        backgroundColor: '#333',
        shadowOpacity: 0,
        elevation: 0,
    },
    startButtonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 20,
        marginLeft: 10,
    },
});

export default SetupScreen;
