import FontAwesome from "@expo/vector-icons/FontAwesome";
import Box from "../platform/Box";

interface FabButtonProps {
  onPress: () => void;
}

const FABButton = ({ onPress }: FabButtonProps) => {
  return (
    <Box
      position="absolute"
      right={16}
      bottom={16}
      width={56}
      height={56}
      borderRadius={28}
      backgroundColor="#111827"
      alignItems="center"
      justifyContent="center"
      onPress={onPress}
    >
      <FontAwesome name="plus" size={16} color="#FFFFFF" />
    </Box>
  );
};

export default FABButton;
