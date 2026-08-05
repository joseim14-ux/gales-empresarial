import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";

/**
 * Barra superior estándar: botón volver (opcional) + título centrado.
 * Se usa en todas las pantallas internas (Login, Recuperar contraseña, etc.)
 */
export default function TopBar({ title = "", onBack, right }) {
  return (
    <View style={styles.row}>
      <View style={styles.side}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <ArrowLeft size={20} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={[styles.side, styles.sideRight]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 16,
  },
  side: { width: 36 },
  sideRight: { alignItems: "flex-end" },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: -6,
  },
  title: {
    fontFamily: fonts.displaySemibold,
    fontSize: 16,
    color: colors.text,
  },
});
