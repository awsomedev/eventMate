export type Event = {
  id: string;
  title: string;
  startAt: string;
  endAt: string;
  venueName: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  imageUrl?: string;
  updatedAt: string;
};
