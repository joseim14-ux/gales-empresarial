import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { radius, layout } from "../theme/spacing";

/**
 * Botón estándar de la app. Variantes: primary | secondary | link
 * Mismo alto y radio en todas las pantallas (ver theme/spacing.js)
 */
export default function Button({
  children,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  icon,
  style,
}) {
  const styles = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={isDisabled ? undefined : onPress}
      activeOpacity={0.85}
      disabled={isDisabled}
      style={[
        base.button,
        { backgroundColor: styles.bg, borderColor: styles.border, borderWidth: styles.borderWidth },
        isDisabled && variant === "primary" && { backgroundColor: "#B9C6DC" },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={styles.color} />
      ) : (
        <>
          {icon}
          <Text style={[base.text, { color: styles.color }]}>{children}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const variantStyles = {
  primary: { bg: colors.navy, color: "#fff", border: "transparent", borderWidth: 0 },
  secondary: { bg: "#fff", color: colors.navy, border: colors.border, borderWidth: 1.5 },
  danger: { bg: "#fff", color: colors.red, border: colors.redSoft, borderWidth: 1.5 },
  link: { bg: "transparent", color: colors.blue, border: "transparent", borderWidth: 0 },
};

const base = StyleSheet.create({
  button: {
    height: layout.buttonHeight,
    borderRadius: radius.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
  },
  text: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
  },
});
