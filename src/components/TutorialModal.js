import React, { useState, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { X, Users, RotateCcw, Timer, Eye, CheckCircle, ArrowLeft } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const TutorialModal = ({ visible, onClose }) => {
    const [step, setStep] = useState(0);

    // Resetar o passo sempre que o modal abrir
    useEffect(() => {
        if (visible) {
            setStep(0);
        }
    }, [visible]);

    const steps = [
        {
            icon: <Users color="#FF007F" size={60} />,
            title: "Batalha de Grupos",
            text: "Agora o jogo é entre dois times! Forme os grupos e preparem-se para o duelo.",
        },
        {
            icon: <RotateCcw color="#00E5FF" size={60} />,
            title: "Gerar Palavra",
            text: "O botão é global! Qualquer um gera a palavra, e ela vale para ambos os grupos ao mesmo tempo.",
        },
        {
            icon: <Timer color="#FFE01B" size={60} />,
            title: "Timer de 30s",
            text: "Um cronômetro inicia em cada rodada. Você deve começar a cantar antes do BEEP tocar!",
        },
        {
            icon: <Eye color="#A020F0" size={60} />,
            title: "Dicas de Músicas",
            text: "Bateu o branco? Clique em 'Ver exemplos' para ver músicas reais com aquela palavra.",
        },
        {
            icon: <CheckCircle color="#4CD964" size={60} />,
            title: "Pontuação",
            text: "O grupo que cantar primeiro ganha o ponto! Toque no +1 do lado do vencedor no placar.",
        }
    ];

    const handleNext = () => {
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            onClose();
        }
    };

    const handleBack = () => {
        if (step > 0) {
            setStep(step - 1);
        }
    };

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

                    <View style={styles.content}>
                        <View style={styles.iconContainer}>
                            {steps[step].icon}
                        </View>
                        <Text style={styles.title}>{steps[step].title}</Text>
                        <Text style={styles.text}>{steps[step].text}</Text>
                    </View>

                    <View style={styles.footer}>
                        <View style={styles.dots}>
                            {steps.map((_, index) => (
                                <View
                                    key={index}
                                    style={[styles.dot, step === index && styles.activeDot]}
                                />
                            ))}
                        </View>

                        <View style={styles.buttonContainer}>
                            {step > 0 && (
                                <TouchableOpacity style={[styles.button, styles.backButton]} onPress={handleBack}>
                                    <ArrowLeft color="#000" size={24} />
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={handleNext}>
                                <Text style={styles.buttonText}>
                                    {step === steps.length - 1 ? "BORA CANTAR!" : "PRÓXIMO"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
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
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    modalView: {
        width: width * 0.85,
        backgroundColor: '#1E1E1E',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#333',
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 5,
    },
    content: {
        alignItems: 'center',
        marginVertical: 20,
        minHeight: 200,
        justifyContent: 'center',
    },
    iconContainer: {
        marginBottom: 20,
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 50,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        color: '#CCC',
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 10,
    },
    dots: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#444',
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: '#00E5FF',
        width: 20,
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        gap: 10,
    },
    button: {
        paddingVertical: 15,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextButton: {
        backgroundColor: '#00E5FF',
        flex: 2,
    },
    backButton: {
        backgroundColor: '#444',
        flex: 1,
    },
    buttonText: {
        color: '#000',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default TutorialModal;
