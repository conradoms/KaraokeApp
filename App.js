import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameScreen from './src/screens/GameScreen';
import SetupScreen from './src/screens/SetupScreen';
import TutorialModal from './src/components/TutorialModal';

export default function App() {
  const [groups, setGroups] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [includeEnglish, setIncludeEnglish] = useState(false);

  // Tutorial State
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    checkTutorialStatus();
  }, []);

  const checkTutorialStatus = async () => {
    try {
      const hasSeen = await AsyncStorage.getItem('@karaoke_battle_tutorial_seen');
      if (hasSeen !== 'true') {
        setShowTutorial(true);
      }
    } catch (e) {
      console.log('Erro ao ler tutorial status', e);
    }
  };

  const closeTutorial = async () => {
    setShowTutorial(false);
    try {
      await AsyncStorage.setItem('@karaoke_battle_tutorial_seen', 'true');
    } catch (e) {
      console.log('Erro ao salvar tutorial status', e);
    }
  };

  const handleStartGame = (groupsList, selectedIncludeEnglish) => {
    setGroups(groupsList);
    setIncludeEnglish(selectedIncludeEnglish);
    setGameStarted(true);
  };

  const handleUpdateGroups = (updatedGroups) => {
    setGroups(updatedGroups);
  };

  const handleExitGame = () => {
    setGameStarted(false);
    setGroups([]);
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        {gameStarted ? (
          <GameScreen
            groups={groups}
            includeEnglish={includeEnglish}
            onUpdateGroups={handleUpdateGroups}
            onExit={handleExitGame}
          />
        ) : (
          <SetupScreen
            onStartGame={handleStartGame}
            onOpenTutorial={() => setShowTutorial(true)}
          />
        )}

        <TutorialModal visible={showTutorial} onClose={closeTutorial} />

        <StatusBar style="light" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});
