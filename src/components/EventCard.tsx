import { memo } from "react";
import { Image } from "@/src/platform/Image";
import { Box } from "@/src/platform/Box";
import { Text } from "@/src/platform/Text";

type Props = {
  title: string;
  subtitle?: string;
  datetime: string;
  imageUrl?: string;
  isUpdated?: boolean;
  onPress?: () => void;
};

function EventCardBase({
  title,
  subtitle,
  datetime,
  imageUrl,
  isUpdated,
  onPress,
}: Props) {
  return (
    <Box padding={16} onPress={onPress}>
      <Box
        flexDirection="row"
        alignItems="flex-start"
        justifyContent="space-between"
        gap={16}
      >
        <Box width={228}>
          {isUpdated || subtitle ? (
            <Box
              alignSelf="flex-start"
              backgroundColor="#E8F0FE"
              paddingHorizontal={8}
              paddingVertical={2}
              borderRadius={9999}
              marginBottom={4}
            >
              <Text
                color="#1D4ED8"
                fontSize={12}
                fontWeight="700"
                lineHeight={16}
              >
                {subtitle ?? "Updated"}
              </Text>
            </Box>
          ) : null}
          <Text color="#121417" fontSize={16} fontWeight="700" lineHeight={20}>
            {title}
          </Text>
          <Text color="#61708A" fontSize={14} lineHeight={21}>
            {datetime}
          </Text>
        </Box>
        <Box
          width={130}
          height={70}
          backgroundColor="#F1F5F9"
          borderRadius={12}
          overflow="hidden"
        >
          <Image source={{ uri: imageUrl }} width="100%" height="100%" />
        </Box>
      </Box>
    </Box>
  );
}

export const EventCard = memo(EventCardBase);
