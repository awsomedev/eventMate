import { Box } from "@/src/platform/Box";
import { FlatList } from "react-native";
import { useAllEventsViewModel } from "@/src/view-models/eventsViewModel";
import { EventCard } from "@/src/components/EventCard";
import { useRouter } from "expo-router";
import { Separator } from "@/src/components/Separator";
import { formatDateRange } from "@/src/utils/date";
import { useState } from "react";
import DraftEventSheet from "@/src/components/DraftEventSheet";
import FABButton from "@/src/components/FABButton";

export default function AllEventsScreen() {
  const { events } = useAllEventsViewModel();
  const router = useRouter();
  const [showDraft, setShowDraft] = useState(false);

  return (
    <Box flex={1} backgroundColor="#FFFFFF">
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            title={item.title}
            datetime={formatDateRange(item.startAt, item.endAt)}
            imageUrl={item.imageUrl}
            isUpdated={item.isUpdated}
            onPress={() =>
              router.push({
                pathname: "/(event)/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        ItemSeparatorComponent={Separator}
      />
      <FABButton onPress={() => setShowDraft(true)} />
      <DraftEventSheet
        visible={showDraft}
        onClose={() => setShowDraft(false)}
        mode="create"
        onOptimisticSave={() => {}}
      />
    </Box>
  );
}
