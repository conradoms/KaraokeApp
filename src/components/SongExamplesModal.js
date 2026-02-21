import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { X, Music } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SongExamplesModal = ({ visible, onClose, word, songs }) => {
    return (
        <Modal
            animationType="slide"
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
                        <Music color="#FFE01B" size={28} />
                        <Text style={styles.title}>Músicas com</Text>
                        <Text style={styles.wordHighlight}>{word}</Text>
                    </View>

                    <FlatList
                        data={songs || []}
                        keyExtractor={(item, index) => index.toString()}
                        style={styles.list}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item, index }) => (
                            <View style={styles.songItem}>
                                <Text style={styles.songNumber}>{index + 1}</Text>
                                <View style={styles.songInfo}>
                                    <Text style={styles.songText}>🎵 {item.musica_artista}</Text>
                                    {item.trecho && item.trecho !== "Trecho não disponível" && (
                                        <Text style={styles.snippetText}>"{item.trecho}..."</Text>
                                    )}
                                </View>
                            </View>
                        )}
                        ListEmptyComponent={
                            <Text style={styles.emptyText}>Nenhuma música de exemplo disponível.</Text>
                        }
                    />

                    <TouchableOpacity style={styles.closeBottomButton} onPress={onClose}>
                        <Text style={styles.closeBottomText}>FECHAR</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.7)',
    },
    modalView: {
        width: '100%',
        maxHeight: '70%',
        backgroundColor: '#1E1E1E',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        paddingTop: 15,
        borderWidth: 1,
        borderColor: '#333',
        borderBottomWidth: 0,
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 5,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 16,
        color: '#AAA',
        marginTop: 10,
    },
    wordHighlight: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFE01B',
        textTransform: 'uppercase',
        marginTop: 5,
        textShadowColor: 'rgba(255, 224, 27, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    list: {
        maxHeight: 300,
    },
    songItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 14,
        borderRadius: 12,
        marginBottom: 8,
    },
    songNumber: {
        color: '#555',
        fontSize: 14,
        fontWeight: 'bold',
        marginRight: 12,
        minWidth: 20,
        textAlign: 'center',
    },
    songInfo: {
        flex: 1,
    },
    songText: {
        color: '#DDD',
        fontSize: 15,
        lineHeight: 22,
    },
    snippetText: {
        color: '#888',
        fontSize: 13,
        fontStyle: 'italic',
        marginTop: 4,
        lineHeight: 18,
    },
    emptyText: {
        color: '#555',
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
    },
    closeBottomButton: {
        backgroundColor: '#333',
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 15,
    },
    closeBottomText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default SongExamplesModal;
