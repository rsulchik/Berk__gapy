import records from "./workbook-doors.json";

export type DoorKind = "wood" | "steel";

export interface DoorVariant {
  row: number;
  height: number;
  width: number;
  priceTmt: number;
  namedWidth?: number;
  namedSize?: string;
  opening?: string;
  listedLength?: number;
}

export interface WorkbookDoor {
  id: string;
  model: string;
  detail: string;
  kind: DoorKind;
  asset: string;
  realImage?: string;
  variants: DoorVariant[];
}

export const workbookDoors = records as WorkbookDoor[];

export function workbookDoorImage(door: WorkbookDoor) {
  return door.realImage
    ? `/catalog-real/${door.realImage}.webp`
    : `/catalog-doors/${door.asset}.webp`;
}
