import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, Plus, Trash2, Play, Globe } from 'lucide-react-native';

const SetupScreen = ({ onStartGame, onOpenTutorial }) => {
    const [name, setName] = useState('');
    const [participants, setParticipants] = useState([]);
    const [language, setLanguage] = useState('pt'); // 'pt' ou 'en'

    const addParticipant = () => {
        if (!name.trim()) return;
        if (participants.some(p => p.name.toLowerCase() === name.trim().toLowerCase())) {
            Alert.alert("Ops!", "Esse nome já existe.");
            return;
        }

        const newParticipant = {
            id: Date.now().toString(),
            name: name.trim(),
            score: 0
        };

        setParticipants([...participants, newParticipant]);
        setName('');
    };

    const removeParticipant = (id) => {
        setParticipants(participants.filter(p => p.id !== id));
    };

    const handleStart = () => {
        if (participants.length < 2) {
            Alert.alert("Quase lá!", "Adicione pelo menos 2 participantes ou times.");
            return;
        }
        // Agora passamos também o idioma escolhido
        onStartGame(participants, language);
    };

    const LangButton = ({ lang, label }) => (
        <TouchableOpacity
            style={[styles.langButton, language === lang && styles.activeLangButton]}
            onPress={() => setLanguage(lang)}
        >
            <Text style={[styles.langText, language === lang && styles.activeLangText]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onOpenTutorial} style={styles.helpButton}>
                        <Users color="#00E5FF" size={40} />
                    </TouchableOpacity>
                    <Text style={styles.title}>QUEM VAI JOGAR?</Text>
                    <Text style={styles.subtitle}>Adicione times ou pessoas</Text>
                    <TouchableOpacity onPress={onOpenTutorial} style={styles.helpTextContainer}>
                        <Text style={styles.helpText}>Ajuda / Tutorial</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.langContainer}>
                    <Globe color="#888" size={20} style={{ marginRight: 10 }} />
                    <LangButton lang="pt" label="🇧🇷 PT" />
                    <LangButton lang="en" label="🇺🇸 EN" />
                </View>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Nome do participante/time"
                        placeholderTextColor="#666"
                        value={name}
                        onChangeText={setName}
                        onSubmitEditing={addParticipant}
                        returnKeyType="done"
                    />
                    <TouchableOpacity style={styles.addButton} onPress={addParticipant}>
                        <Plus color="#000" size={24} />
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={participants}
                    keyExtractor={(item) => item.id}
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <View style={styles.participantItem}>
                            <Text style={styles.participantName}>{item.name}</Text>
                            <TouchableOpacity onPress={() => removeParticipant(item.id)}>
                                <Trash2 color="#F44336" size={20} />
                            </TouchableOpacity>
                        </View>
                    )}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Nenhum participante adicionado ainda.</Text>
                    }
                />

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[styles.startButton, participants.length < 2 && styles.disabledButton]}
                        onPress={handleStart}
                        disabled={participants.length < 2}
                    >
                        <Play color="#000" size={24} fill="#000" />
                        <Text style={styles.startButtonText}>INICIAR BATALHA</Text>
                    </TouchableOpacity>
                </View>
            </View>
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
    },
    header: {
        alignItems: 'center',
        marginVertical: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FFF',
        marginTop: 10,
        letterSpacing: 2,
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
    langContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    langButton: {
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#333',
        marginHorizontal: 5,
        backgroundColor: '#1A1A1A',
    },
    activeLangButton: {
        borderColor: '#7D3C98',
        backgroundColor: 'rgba(125, 60, 152, 0.2)',
    },
    langText: {
        color: '#666',
        fontWeight: 'bold',
    },
    activeLangText: {
        color: '#FFF',
    },
    inputContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        color: '#FFF',
        padding: 15,
        borderRadius: 10,
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#333',
        marginRight: 10,
    },
    addButton: {
        backgroundColor: '#00E5FF',
        width: 50,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        flex: 1,
        marginBottom: 20,
    },
    listContent: {
        paddingBottom: 20,
    },
    participantItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#FF007F',
    },
    participantName: {
        fontSize: 18,
        color: '#FFF',
        fontWeight: 'bold',
    },
    emptyText: {
        color: '#555',
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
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
