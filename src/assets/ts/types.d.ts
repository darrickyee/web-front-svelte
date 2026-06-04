export interface EntryData {
  group: string;
  stop_id: string;
  route_id: string;
  direction_id: string;
}

export interface PredictionResponseItem {
  stop_id: string;
  route_id: string;
  direction_id: number;
  departure_time?: string;
  departure_uncertainty?: number;
  stop_name: string;
  parent_station: string;
  route_long_name: string;
  route_color: string;
  route_text_color: string;
  trip_headsign: string;
}
