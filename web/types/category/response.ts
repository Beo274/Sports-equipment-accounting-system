import { MeasureResponse } from "../measure/response";

export interface ClassResponse {
  id: number;
  name: string;
  shortName: string;
  baseClassId?: number;
  measure?: MeasureResponse;
}
