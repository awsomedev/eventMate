import { useMemo } from "react";
import { BottomSheetView } from "@gorhom/bottom-sheet";
import BottomSheetBase from "@/src/components/BottomSheetBase";
import { Platform, StyleSheet } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";
import Button from "../platform/Button";

type Props = {
  visible: boolean;
  onClose: () => void;
  initialDate: Date;
  mode: "datetime" | "date" | "time";
  onConfirm: (d: Date) => void;
};

export default function DateTimeSheet({
  visible,
  onClose,
  initialDate,
  mode,
  onConfirm,
}: Props) {
  const snapPoints = useMemo(() => ["65%"], []);

  if (!visible) {
    return null;
  }

  return (
    <BottomSheetBase
      visible={visible}
      onClose={onClose}
      snapPoints={snapPoints}
      initialIndex={0}
      keyboardBehavior="extend"
      backgroundStyle={styles.bg}
      handleIndicatorStyle={styles.handle}
    >
      <BottomSheetView style={styles.content}>
        <Box paddingHorizontal={16} paddingVertical={8}>
          <Text fontSize={16} fontWeight="700">
            Pick{" "}
            {mode === "datetime"
              ? "Date & Time"
              : mode === "date"
              ? "Date"
              : "Time"}
          </Text>
        </Box>
        <Box alignItems="center">
          <DateTimePicker
            value={initialDate}
            mode={mode as any}
            display={Platform.OS === "ios" ? "inline" : "default"}
            accentColor="#111827"
            textColor={"#111827"}
            style={{ width: "100%" }}
          />
        </Box>
        <Box padding={16}>
          <Button>Done</Button>
        </Box>
      </BottomSheetView>
    </BottomSheetBase>
  );
}

const styles = StyleSheet.create({
  bg: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  handle: {
    backgroundColor: "#E5E7EB",
  },
  content: {
    paddingBottom: 8,
  },
});
