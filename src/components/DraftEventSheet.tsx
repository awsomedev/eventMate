import { useCallback, useMemo, useState } from "react";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import BottomSheetBase from "@/src/components/BottomSheetBase";
import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";
import { StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import type { Event } from "@/src/types/event";
import { Image } from "@/src/platform/Image";
import DateTimeSheet from "@/src/components/DateTimeSheet";
import { useDraftEventViewModel } from "@/src/view-models/draftEventViewModel";
import TextField from "../platform/TextField";
import { FontAwesome } from "@expo/vector-icons";
import Button from "../platform/Button";

type DraftEventSheetProps = {
  visible: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initial?: Partial<Event> & { id?: string };
  onOptimisticSave: (draft: Event) => void;
};

export function DraftEventSheet({
  visible,
  onClose,
  mode,
  initial,
  onOptimisticSave,
}: DraftEventSheetProps) {
  const snapPoints = useMemo(() => ["90%"], []);

  const { state, setField, isValid } = useDraftEventViewModel(initial);
  const [error, setError] = useState<string | null>(null);

  const [showStartSheet, setShowStartSheet] = useState(false);
  const [showEndSheet, setShowEndSheet] = useState(false);

  // handled by BottomSheetBase

  const onPickImage = useCallback(async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!res.canceled && res.assets?.[0]?.uri) {
      setField("imageUrl", res.assets[0].uri);
    }
  }, [setField]);

  const handleSave = useCallback(async () => {
    setError(null);
    if (!isValid) {
      setError("Please fill all required fields correctly");
      return;
    }
    const draft: Event = {
      id: initial?.id ?? `draft-${Date.now()}`,
      title: state.title.trim(),
      startAt: state.startAt!.toISOString(),
      endAt: state.endAt!.toISOString(),
      venueName: state.venueName.trim(),
      latitude: Number(state.latitude),
      longitude: Number(state.longitude),
      description: state.description.trim(),
      imageUrl: state.imageUrl,
      updatedAt: new Date().toISOString(),
    };

    // optimistic update
    onOptimisticSave(draft);
    onClose();

    try {
    } catch (e) {
      setError("Failed to save draft. Please try again.");
      // keep sheet closed per requirement; caller may re-open if needed
    }
  }, [state, mode, initial, onOptimisticSave, onClose, isValid]);

  return (
    <>
      <BottomSheetBase
        visible={visible}
        onClose={onClose}
        snapPoints={snapPoints}
        initialIndex={0}
        keyboardBehavior="extend"
        enableDynamicSizing={false}
        backgroundStyle={styles.sheetBg}
        handleIndicatorStyle={styles.handle}
      >
        <BottomSheetScrollView contentContainerStyle={styles.content}>
          <Box paddingHorizontal={16}>
            <Box
              flexDirection="row"
              justifyContent="space-between"
              alignItems="center"
              marginBottom={12}
            >
              <Text fontSize={20} fontWeight="700">
                {mode === "edit" ? "Edit Draft" : "New Draft Event"}
              </Text>
              <Box onPress={onClose} padding={8}>
                <FontAwesome name="close" size={18} color="#61708A" />
              </Box>
            </Box>
            <TextField
              label="Title"
              value={state.title}
              onChangeText={(v) => setField("title", v)}
              placeholder="Event title"
            />
            <Box marginBottom={12}>
              <Text marginBottom={6} fontSize={14} color="#61708A">
                Start
              </Text>
              <Box
                onPress={() => setShowStartSheet(true)}
                padding={12}
                borderRadius={12}
                backgroundColor="#F8FAFC"
              >
                <Box flexDirection="row" alignItems="center">
                  <FontAwesome name="calendar" size={16} color="#61708A" />
                  <Text marginLeft={8}>
                    {state.startAt
                      ? state.startAt.toLocaleString()
                      : "Select start date & time"}
                  </Text>
                </Box>
              </Box>
            </Box>
            <Box marginBottom={12}>
              <Text marginBottom={6} fontSize={14} color="#61708A">
                End
              </Text>
              <Box
                onPress={() => setShowEndSheet(true)}
                padding={12}
                borderRadius={12}
                backgroundColor="#F8FAFC"
              >
                <Box flexDirection="row" alignItems="center">
                  <FontAwesome name="calendar" size={16} color="#61708A" />
                  <Text marginLeft={8}>
                    {state.endAt
                      ? state.endAt.toLocaleString()
                      : "Select end date & time"}
                  </Text>
                </Box>
              </Box>
            </Box>
            <Box flexDirection="row">
              <Box flex={1} marginRight={6}>
                <TextField
                  label="Latitude"
                  value={state.latitude}
                  onChangeText={(v) => setField("latitude", v)}
                  keyboardType="numeric"
                  placeholder="e.g. 37.7858"
                />
              </Box>
              <Box flex={1} marginLeft={6}>
                <TextField
                  label="Longitude"
                  value={state.longitude}
                  onChangeText={(v) => setField("longitude", v)}
                  keyboardType="numeric"
                  placeholder="e.g. -122.4010"
                />
              </Box>
            </Box>
            <TextField
              label="Venue (optional)"
              value={state.venueName}
              onChangeText={(v) => setField("venueName", v)}
              placeholder="Venue name"
            />
            <TextField
              label="Description (optional)"
              value={state.description}
              onChangeText={(v) => setField("description", v)}
              placeholder="Describe the event"
              multiline
            />
            <Box marginBottom={12}>
              <Text marginBottom={6} fontSize={14} color="#61708A">
                Image (optional)
              </Text>
              <Box
                onPress={onPickImage}
                padding={12}
                borderRadius={12}
                backgroundColor="#F8FAFC"
              >
                <Box
                  flexDirection="row"
                  alignItems="center"
                  justifyContent="center"
                >
                  <FontAwesome name="image" size={16} color="#3880F5" />
                  <Text color="#3880F5" marginLeft={8}>
                    {state.imageUrl ? "Change image" : "Pick from gallery"}
                  </Text>
                </Box>
              </Box>
              {state.imageUrl ? (
                <Box
                  marginTop={8}
                  height={140}
                  borderRadius={12}
                  overflow="hidden"
                >
                  <Box asChild>
                    <Box />
                  </Box>
                  <Box
                    position="absolute"
                    left={0}
                    right={0}
                    top={0}
                    bottom={0}
                  >
                    <Box asChild>
                      <Image
                        source={{ uri: state.imageUrl }}
                        width="100%"
                        height="100%"
                      />
                    </Box>
                  </Box>
                </Box>
              ) : null}
            </Box>
            {error ? <Text color="#DC2626">{error}</Text> : null}
            <Button>Save</Button>
          </Box>
        </BottomSheetScrollView>
        {/* Date/Time pickers */}
      </BottomSheetBase>
      <DateTimeSheet
        visible={showStartSheet}
        onClose={() => setShowStartSheet(false)}
        initialDate={state.startAt ?? new Date()}
        mode="datetime"
        onConfirm={(d) => {
          setField("startAt", d);
          setShowStartSheet(false);
        }}
      />
      <DateTimeSheet
        visible={showEndSheet}
        onClose={() => setShowEndSheet(false)}
        initialDate={state.endAt ?? state.startAt ?? new Date()}
        mode="datetime"
        onConfirm={(d) => {
          setField("endAt", d);
          setShowEndSheet(false);
        }}
      />
    </>
  );
}

export default DraftEventSheet;

const styles = StyleSheet.create({
  sheetBg: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  handle: {
    backgroundColor: "#E5E7EB",
  },
  content: {
    paddingBottom: 80,
  },
});
