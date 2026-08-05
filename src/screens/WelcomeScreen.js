import React from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { ArrowLeftRight } from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import Button from "../components/Button";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.logoBox}>
          <ArrowLeftRight color="#fff" size={28} />
        </View>
        <Text style={styles.title}>Bienvenido a{"\n"}Gales Empresarial</Text>
        <Text style={styles.subtitle}>La forma más simple de cambiar tu dinero</Text>
      </View>

      <View>
        <Button onPress={() => navigation.navigate("Login")}>Iniciar sesión</Button>
        <View style={{ height: 12 }} />
        <Button
          variant="secondary"
          onPress={() =>
            Alert.alert(
              "Próximamente",
              "El registro de usuarios estará disponible en el Sprint 2."
            )
          }
        >
          Crear cuenta
        </Button>
        <Text style={styles.legal}>Términos y condiciones · Política de privacidad</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: "space-between",
  },
  top: { alignItems: "center", marginTop: 64 },
  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 24,
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.sub,
    marginTop: 12,
    maxWidth: 240,
    textAlign: "center",
  },
  legal: {
    fontFamily: fonts.bodyRegular,
    fontSize: 12,
    color: colors.faint,
    textAlign: "center",
    marginTop: 20,
  },
});
