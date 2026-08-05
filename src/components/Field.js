import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/typography";
import { radius, spacing } from "../theme/spacing";

/**
 * Campo de formulario estándar: label + input, con soporte para
 * mostrar/ocultar contraseña. Mismo estilo de input en toda la app.
 */
export default function Field({ label, secureToggle, style, inputStyle, ...inputProps }) {
  const [hidden, setHidden] = useState(!!secureToggle);

  return (
    <View style={[styles.wrap, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, inputStyle]}
          placeholderTextColor={colors.faint}
          secureTextEntry={secureToggle ? hidden : inputProps.secureTextEntry}
          {...inputProps}
        />
        {secureToggle && (
          <TouchableOpacity style={styles.eyeBtn} onPress={() => setHidden(!hidden)}>
            {hidden ? <Eye size={18} color={colors.faint} /> : <EyeOff size={18} color={colors.faint} />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.sub,
    marginBottom: 6,
  },
  inputRow: { position: "relative", justifyContent: "center" },
  input: {
    fontFamily: fonts.bodyRegular,
    fontSize: 15,
    color: colors.text,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  eyeBtn: {
    position: "absolute",
    right: 12,
    height: "100%",
    justifyContent: "center",
  },
});
