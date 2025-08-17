import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";
import { SectionList } from "react-native";
import { usePlanViewModel } from "@/src/view-models/planViewModel";
import { EventCard } from "@/src/components/EventCard";
import { Separator } from "@/src/components/Separator";
import { formatTimeAndVenue } from "@/src/utils/date";

export default function PlanScreen() {
  const { sections } = usePlanViewModel();
  return (
    <Box flex={1} backgroundColor="#FFFFFF">
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => (
          <Box
            paddingHorizontal={16}
            paddingVertical={8}
            backgroundColor={"white"}
          >
            <Text fontSize={18} fontWeight="700" color="#121417">
              {title}
            </Text>
          </Box>
        )}
        renderItem={({ item }) => (
          <EventCard
            title={item.title}
            datetime={formatTimeAndVenue(item.startAt, item.venueName)}
            imageUrl={item.imageUrl}
          />
        )}
        ItemSeparatorComponent={Separator}
      />
    </Box>
  );
}
