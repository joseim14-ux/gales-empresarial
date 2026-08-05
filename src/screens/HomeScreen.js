import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking, Alert } from "react-native";
import {
  Bell,
  Wallet,
  FileText,
  User as UserIcon,
  MessageCircle,
  RefreshCw,
} from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { radius, spacing } from "../theme/spacing";
import Card from "../components/Card";
import Button from "../components/Button";

// Número de WhatsApp de soporte de Gales (actualizar con el real antes de producción)
const WHATSAPP_NUMBER = "59899000000";

const RATE = { compra: 39.8, venta: 40.2 };

export default function HomeScreen({ navigation }) {
  const [secondsAgo, setSecondsAgo] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setSecondsAgo((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, []);

  const openWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}`;
    Linking.openURL(url).catch(() =>
      Alert.alert("No se pudo abrir WhatsApp", "Verificá que la aplicación esté instalada.")
    );
  };

  const quickAccess = [
    { label: "Mis cuentas", icon: Wallet, onPress: () => Alert.alert("Mis cuentas", "Disponible en el Sprint 2.") },
    { label: "Historial", icon: FileText, onPress: () => Alert.alert("Historial", "Disponible en el Sprint 2.") },
    { label: "Perfil", icon: UserIcon, onPress: () => Alert.alert("Perfil", "Disponible en el Sprint 2.") },
    { label: "Ayuda", icon: MessageCircle, onPress: openWhatsApp },
  ];

  return (
    <View style={styles.container}>
      {/* Encabezado azul */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hola, José 👋</Text>
          <Text style={styles.company}>Gales Servicios Financieros</Text>
        </View>
        <TouchableOpacity style={styles.bellBtn}>
          <Bell size={18} color="#fff" />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cotización */}
        <Card style={{ marginBottom: 12 }}>
          <View style={styles.rateHeaderRow}>
            <Text style={styles.rateLabel}>Cotización actual</Text>
            <View style={styles.updatedRow}>
              <RefreshCw size={11} color={colors.faint} />
              <Text style={styles.updatedText}>Actualizada hace {secondsAgo} segundos</Text>
            </View>
          </View>
          <View style={styles.rateRow}>
            <View>
              <Text style={styles.rateType}>COMPRA USD</Text>
              <Text style={styles.rateValue}>{RATE.compra.toFixed(2)}</Text>
            </View>
            <View>
              <Text style={styles.rateType}>VENTA USD</Text>
              <Text style={styles.rateValue}>{RATE.venta.toFixed(2)}</Text>
            </View>
          </View>
        </Card>

        <Button
          onPress={() => Alert.alert("Nueva operación", "El flujo de operación se agrega en el Sprint 2.")}
        >
          Nueva operación
        </Button>

        <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        <View style={styles.grid}>
          {quickAccess.map(({ label, icon: Icon, onPress }) => (
            <TouchableOpacity key={label} style={styles.quickCard} onPress={onPress}>
              <Icon size={18} color={colors.navy} />
              <Text style={styles.quickLabel}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    backgroundColor: colors.navy,
    paddingHorizontal: spacing.xl,
    paddingTop: 20,
    paddingBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  greeting: { fontFamily: fonts.bodyRegular, fontSize: 13, color: "rgba(255,255,255,0.75)" },
  company: { fontFamily: fonts.displaySemibold, fontSize: 17, color: "#fff", marginTop: 2 },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
  },
  bellDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.amber,
  },
  content: { paddingHorizontal: spacing.xl, paddingTop: 20, paddingBottom: 40 },
  rateHeaderRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  rateLabel: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.sub },
  updatedRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  updatedText: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.faint },
  rateRow: { flexDirection: "row", gap: 28 },
  rateType: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.faint },
  rateValue: { fontFamily: fonts.displayBold, fontSize: 20, color: colors.text, marginTop: 2 },
  sectionTitle: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.sub, marginTop: 28, marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  quickCard: {
    width: "47%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingVertical: 16,
    paddingHorizontal: 14,
    gap: 8,
  },
  quickLabel: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.text },
});
