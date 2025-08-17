import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";
import { TextInput } from "react-native";
import { memo } from "react";

type Props = {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?:
    | "default"
    | "numeric"
    | "email-address"
    | "phone-pad"
    | "number-pad";
  multiline?: boolean;
  secureTextEntry?: boolean;
};

export const TextField = memo(function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  multiline,
  secureTextEntry,
}: Props) {
  return (
    <Box marginBottom={12}>
      {label ? (
        <Text marginBottom={6} fontSize={14} color="#61708A">
          {label}
        </Text>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        style={{
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#E5E7EB",
          paddingHorizontal: 12,
          paddingVertical: multiline ? 10 : 8,
          fontSize: 16,
        }}
      />
    </Box>
  );
});

export default TextField;
