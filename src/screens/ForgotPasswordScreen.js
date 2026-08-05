import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Mail, Check } from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import TopBar from "../components/TopBar";
import Field from "../components/Field";
import Button from "../components/Button";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <View style={styles.container}>
      <TopBar onBack={() => navigation.goBack()} />

      {!sent ? (
        <>
          <View style={styles.iconWrap}>
            <View style={[styles.iconCircle, { backgroundColor: colors.blueSoft }]}>
              <Mail color={colors.blue} size={26} />
            </View>
          </View>
          <Text style={styles.desc}>
            Ingresá tu correo electrónico y te enviaremos un enlace para crear una nueva
            contraseña.
          </Text>
          <Field
            label="Correo electrónico"
            placeholder="ejemplo@correo.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Button disabled={!email} onPress={() => setSent(true)}>
            Enviar enlace
          </Button>
        </>
      ) : (
        <View style={styles.confirmWrap}>
          <View style={[styles.iconCircle, { backgroundColor: colors.greenSoft }]}>
            <Check color={colors.green} size={26} />
          </View>
          <Text style={styles.confirmTitle}>Revisá tu correo</Text>
          <Text style={styles.confirmDesc}>Te enviamos un enlace a {email}</Text>
        </View>
      )}

      <View style={{ flex: 1 }} />
      <Button variant="link" onPress={() => navigation.navigate("Login")}>
        Volver al inicio de sesión
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 },
  iconWrap: { alignItems: "center", marginVertical: 16 },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  desc: {
    fontFamily: fonts.bodyRegular,
    fontSize: 14,
    color: colors.sub,
    textAlign: "center",
    marginBottom: 24,
  },
  confirmWrap: { alignItems: "center", marginTop: 64 },
  confirmTitle: {
    fontFamily: fonts.displaySemibold,
    fontSize: 17,
    color: colors.text,
    marginTop: 16,
  },
  confirmDesc: {
    fontFamily: fonts.bodyRegular,
    fontSize: 13,
    color: colors.sub,
    marginTop: 8,
  },
});
