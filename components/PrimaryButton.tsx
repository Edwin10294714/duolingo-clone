import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, Text } from "react-native";

import { colors } from "@/theme";

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled }: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      className="button__primary"
      disabled={disabled}
      onPress={onPress}
    >
      <Text className="button__primary-text">{label}</Text>
      <Ionicons color={colors.canvas} name="chevron-forward" size={34} />
    </TouchableOpacity>
  );
}
