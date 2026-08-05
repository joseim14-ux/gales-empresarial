import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import TopBar from "../components/TopBar";
import Field from "../components/Field";
import Button from "../components/Button";

export default function LoginScreen({ navigation }) {
  const [doc, setDoc] = useState("");
  const [pass, setPass] = useState("");

  const canSubmit = doc.length > 0 && pass.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TopBar onBack={() => navigation.goBack()} />
      <Text style={styles.title}>Iniciar sesión</Text>

      <Field
        label="Documento de identidad"
        placeholder="4.123.456-7"
        value={doc}
        onChangeText={setDoc}
        keyboardType="default"
        autoCapitalize="none"
      />
      <Field
        label="Contraseña"
        placeholder="••••••••"
        value={pass}
        onChangeText={setPass}
        secureToggle
      />

      <TouchableOpacity onPress={() => navigation.navigate("Forgot")} style={{ marginBottom: 32 }}>
        <Text style={styles.forgot}>Olvidé mi contraseña</Text>
      </TouchableOpacity>

      <Button disabled={!canSubmit} onPress={() => navigation.replace("Home")}>
        Ingresar
      </Button>

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>¿No tenés cuenta? </Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Welcome")
          }
        >
          <Text style={styles.footerLink}>Crear cuenta</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingHorizontal: 24, paddingTop: 24 },
  title: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    color: colors.text,
    marginBottom: 24,
  },
  forgot: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.blue,
  },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 20 },
  footerText: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.sub },
  footerLink: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.blue },
});
