import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Linking, Dimensions } from 'react-native';
import { X, Info, Github, Mail, User } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AboutModal = ({ visible, onClose, version }) => {
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <X color="#666" size={24} />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <Info color="#00E5FF" size={40} />
                        <Text style={styles.title}>SOBRE O APP</Text>
                    </View>

                    <View style={styles.content}>
                        <View style={styles.infoRow}>
                            <User color="#888" size={20} />
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.label}>Criador</Text>
                                <Text style={styles.value}>Conrado</Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <Mail color="#888" size={20} />
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.label}>Contato</Text>
                                <Text style={styles.value}>conradoms.tech@gmail.com</Text>
                            </View>
                        </View>

                        <View style={styles.infoRow}>
                            <Github color="#888" size={20} />
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.label}>Versão</Text>
                                <Text style={styles.value}>{version || "1.0.0"}</Text>
                            </View>
                        </View>
                    </View>

                    <Text style={styles.description}>
                        Karaoke Battle é um jogo divertido para festas e encontros com amigos.
                        Cante, dispute e divirta-se!
                    </Text>

                    <TouchableOpacity style={styles.closeBottomButton} onPress={onClose}>
                        <Text style={styles.closeBottomText}>VOLTAR</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.85)',
        padding: 20,
    },
    modalView: {
        width: '100%',
        backgroundColor: '#1E1E1E',
        borderRadius: 24,
        padding: 25,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
        shadowColor: '#00E5FF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    closeButton: {
        position: 'absolute',
        right: 15,
        top: 15,
        padding: 5,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    title: {
        fontSize: 22,
        fontWeight: '900',
        color: '#FFF',
        marginTop: 10,
        letterSpacing: 2,
    },
    content: {
        width: '100%',
        marginBottom: 20,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
    },
    infoTextContainer: {
        marginLeft: 15,
    },
    label: {
        color: '#666',
        fontSize: 12,
        textTransform: 'uppercase',
        fontWeight: 'bold',
    },
    value: {
        color: '#DDD',
        fontSize: 16,
        marginTop: 2,
    },
    description: {
        color: '#888',
        textAlign: 'center',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 25,
        fontStyle: 'italic',
    },
    closeBottomButton: {
        backgroundColor: '#333',
        paddingVertical: 14,
        width: '100%',
        borderRadius: 30,
        alignItems: 'center',
    },
    closeBottomText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },
});

export default AboutModal;
