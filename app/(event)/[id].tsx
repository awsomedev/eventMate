import { useMemo, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, Share } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";
import { Image } from "@/src/platform/Image";
import { getEventById } from "@/src/storage/local";
import { formatEventRange } from "@/src/utils/dates";
import DraftEventSheet from "@/src/components/DraftEventSheet";
import Button from "@/src/platform/Button";
import { FontAwesome } from "@expo/vector-icons";
import { scheduleEventReminder } from "@/src/utils/notifications";
import DeeplinkManager from "@/src/utils/deeplink";

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  const event = useMemo(
    () => (id ? getEventById(String(id)) : undefined),
    [id]
  );

  if (!event) {
    return (
      <Box flex={1} alignItems="center" justifyContent="center" padding={16}>
        <Text fontSize={16} color="#121417">
          Event not found.
        </Text>
        <Box onPress={() => router.back()} marginTop={12}>
          <Text fontSize={16} color="#3880F5" fontWeight="700">
            Back
          </Text>
        </Box>
      </Box>
    );
  }

  const hasCoords =
    Number.isFinite(event.latitude) && Number.isFinite(event.longitude);

  const onShare = async () => {
    try {
      if (!id) return;
      await Share.share({
        message: DeeplinkManager.createDeeplink("events", { eventId: id }),
      });
    } catch {}
  };

  const [sheetOpen, setSheetOpen] = useState(false);
  const [isGoing, setIsGoing] = useState(false);

  return (
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ backgroundColor: "#FFFFFF", flex: 1 }}
    >
      <Box position="relative">
        <Image
          source={event.imageUrl ? { uri: event.imageUrl } : undefined}
          width="100%"
          height={218}
        />
        {isGoing ? (
          <Box
            position="absolute"
            top={12}
            left={12}
            paddingHorizontal={10}
            height={28}
            borderRadius={14}
            backgroundColor="#DCFCE7"
            alignItems="center"
            justifyContent="center"
            flexDirection="row"
          >
            <FontAwesome name="check" size={12} color="#16A34A" />
            <Text marginLeft={6} color="#166534" fontWeight="700">
              You’re attending
            </Text>
          </Box>
        ) : null}
        <Box
          position="absolute"
          top={12}
          right={12}
          width={36}
          height={36}
          borderRadius={18}
          backgroundColor="#FFFFFF"
          alignItems="center"
          justifyContent="center"
          onPress={onShare}
        >
          <FontAwesome name="share-alt" size={16} color="#121417" />
        </Box>
      </Box>

      <Box paddingHorizontal={16} paddingTop={20} paddingBottom={12}>
        <Text fontSize={22} fontWeight="700" color="#121417">
          {event.title}
        </Text>
      </Box>

      <Box paddingHorizontal={16} paddingVertical={12}>
        <Text fontSize={14} color="#61708A">
          {formatEventRange(event.startAt, event.endAt)}
        </Text>
      </Box>

      <Box paddingHorizontal={16} paddingVertical={12}>
        <Text fontSize={14} color="#61708A">
          {event.venueName}
        </Text>
      </Box>

      {event.description ? (
        <Box paddingHorizontal={16} paddingVertical={12}>
          <Text fontSize={16} color="#121417" lineHeight={24}>
            {event.description}
          </Text>
        </Box>
      ) : null}

      <Box paddingHorizontal={16} paddingVertical={12}>
        {hasCoords ? (
          <Box height={201} borderRadius={12} overflow="hidden">
            <MapView
              style={{ flex: 1 }}
              initialRegion={{
                latitude: event.latitude as number,
                longitude: event.longitude as number,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{
                  latitude: event.latitude as number,
                  longitude: event.longitude as number,
                }}
              />
            </MapView>
          </Box>
        ) : (
          <Box
            height={201}
            borderRadius={12}
            backgroundColor="#F0F2F5"
            alignItems="center"
            justifyContent="center"
          >
            <Text color="#61708A">Location not available</Text>
          </Box>
        )}
      </Box>

      <Box paddingHorizontal={16} paddingVertical={12}>
        <Button
          size="lg"
          variant={isGoing ? "secondary" : "primary"}
          onPress={async () => {
            setIsGoing((v) => !v);
            if (!isGoing) {
              const fireISO = new Date(Date.now() + 10 * 1000).toISOString();
              await scheduleEventReminder(event.title, fireISO, 0);
            }
          }}
        >
          {isGoing ? "I'm out 😅" : "Count me in 🎉"}
        </Button>
      </Box>

      <Box paddingHorizontal={16}>
        <Button onPress={() => setSheetOpen(true)}>Edit Draft</Button>
      </Box>

      <DraftEventSheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        mode="edit"
        initial={event}
        onOptimisticSave={() => {}}
      />
    </ScrollView>
  );
}
