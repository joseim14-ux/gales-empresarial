import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { ArrowLeftRight } from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";

/**
 * Splash: se muestra al abrir la app y navega automáticamente
 * a Bienvenida luego de un breve delay.
 */
export default function SplashScreen({ navigation }) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    const timer = setTimeout(() => {
      navigation.replace("Welcome");
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] });

  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <ArrowLeftRight color="#fff" size={28} />
      </View>
      <Text style={styles.title}>Gales Empresarial</Text>
      <Text style={styles.subtitle}>Tu cambio, simple y seguro</Text>
      <Animated.View style={[styles.spinner, { transform: [{ rotate }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 26,
    color: colors.navy,
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.sub,
    marginTop: 4,
  },
  spinner: {
    marginTop: 40,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2.5,
    borderColor: colors.border,
    borderTopColor: colors.navy,
  },
});
