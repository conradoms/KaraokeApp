import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const TOTAL_TIME = 30;

const CountdownTimer = ({ isRunning, onTimeUp }) => {
    const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const intervalRef = useRef(null);

    useEffect(() => {
        if (isRunning) {
            setTimeLeft(TOTAL_TIME);

            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current);
                        onTimeUp();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
            setTimeLeft(TOTAL_TIME);
        }

        return () => clearInterval(intervalRef.current);
    }, [isRunning]);

    // Pulsação nos últimos 5 segundos
    useEffect(() => {
        if (isRunning && timeLeft <= 5 && timeLeft > 0) {
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.3,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [timeLeft, isRunning]);

    const getColor = () => {
        if (timeLeft > 20) return '#00E676'; // Verde
        if (timeLeft > 10) return '#FFE01B'; // Amarelo
        if (timeLeft > 5) return '#FF9800';  // Laranja
        return '#FF1744';                     // Vermelho
    };

    const progress = timeLeft / TOTAL_TIME;
    const color = getColor();

    if (!isRunning) return null;

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.timerCircle,
                    {
                        borderColor: color,
                        transform: [{ scale: pulseAnim }],
                        shadowColor: color,
                    },
                ]}
            >
                <Text style={[styles.timeText, { color }]}>{timeLeft}</Text>
                <Text style={styles.secondsLabel}>seg</Text>
            </Animated.View>

            {/* Barra de progresso */}
            <View style={styles.progressBarContainer}>
                <View
                    style={[
                        styles.progressBar,
                        {
                            width: `${progress * 100}%`,
                            backgroundColor: color,
                        },
                    ]}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 10,
    },
    timerCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 15,
        elevation: 8,
    },
    timeText: {
        fontSize: 32,
        fontWeight: '900',
    },
    secondsLabel: {
        fontSize: 10,
        color: '#888',
        marginTop: -3,
        textTransform: 'uppercase',
    },
    progressBarContainer: {
        width: '80%',
        height: 4,
        backgroundColor: '#333',
        borderRadius: 2,
        marginTop: 12,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: 2,
    },
});

export default CountdownTimer;
