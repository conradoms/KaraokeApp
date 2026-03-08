import React from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';

let BannerAd = null;
let BannerAdSize = null;
let TestIds = null;

try {
    const ads = require('react-native-google-mobile-ads');
    BannerAd = ads.BannerAd;
    BannerAdSize = ads.BannerAdSize;
    TestIds = ads.TestIds;
} catch (e) {
    console.log('react-native-google-mobile-ads not available (Expo Go?)');
}

const adUnitId = __DEV__ && TestIds ? TestIds.BANNER : 'ca-app-pub-3940256099942544/9214589741';

const AdBanner = () => {
    if (Platform.OS !== 'android') return null;

    // Se o módulo nativo não está disponível, não renderiza nada
    if (!BannerAd) {
        return <View style={styles.container}><Text style={styles.fallbackText}>Ad (dev build only)</Text></View>;
    }

    return (
        <View style={styles.container}>
            <BannerAd
                unitId={adUnitId}
                size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
                requestOptions={{
                    requestNonPersonalizedAdsOnly: true,
                }}
                onAdFailedToLoad={(error) => {
                    console.log('AdMob Error:', error);
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1A1A1A',
        minHeight: 50,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    fallbackText: {
        color: '#555',
        fontSize: 12,
    },
});

export default AdBanner;
