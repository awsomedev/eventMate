import { useEffect, useMemo, useRef, useCallback } from "react";
import BottomSheet, { BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import type { ViewStyle } from "react-native";

type KeyboardBehavior = "extend" | "fillParent" | "interactive";

type Props = {
  visible: boolean;
  onClose: () => void;
  snapPoints?: (string | number)[];
  initialIndex?: number; // which snap index to open at when visible
  keyboardBehavior?: KeyboardBehavior;
  enableDynamicSizing?: boolean;
  backgroundStyle?: ViewStyle;
  handleIndicatorStyle?: ViewStyle;
  children: React.ReactNode;
  showBackdrop?: boolean;
};

export default function BottomSheetBase({
  visible,
  onClose,
  snapPoints: snapPointsProp,
  initialIndex = 0,
  keyboardBehavior = "extend",
  enableDynamicSizing = false,
  backgroundStyle,
  handleIndicatorStyle,
  showBackdrop = true,
  children,
}: Props) {
  const ref = useRef<BottomSheet>(null);
  const snapPoints = useMemo(
    () => snapPointsProp ?? ["40%", "60%", "90%"],
    [snapPointsProp]
  );

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={initialIndex}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    [initialIndex]
  );

  useEffect(() => {
    if (visible) {
      // open to desired index
      if (initialIndex >= 0) {
        ref.current?.snapToIndex(initialIndex);
      } else {
        ref.current?.expand();
      }
    } else {
      ref.current?.close();
    }
  }, [visible, initialIndex]);

  return (
    <BottomSheet
      ref={ref}
      index={visible ? initialIndex : -1}
      snapPoints={snapPoints}
      keyboardBehavior={keyboardBehavior}
      enableDynamicSizing={enableDynamicSizing}
      enablePanDownToClose
      onClose={onClose}
      backgroundStyle={backgroundStyle}
      handleIndicatorStyle={handleIndicatorStyle}
      backdropComponent={showBackdrop ? renderBackdrop : undefined}
    >
      {children}
    </BottomSheet>
  );
}
