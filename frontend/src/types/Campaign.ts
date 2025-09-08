import {type Performance } from "../types/Performance";

export interface Campaign {
  id: string;
  name: string;
  objective?: string;
  status: string;
  budget?: number;
  currency: string;
  createdAt: string;
  performance?: Performance[];
}
