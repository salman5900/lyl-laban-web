import type { MouseEvent } from 'react';
import type { DessertSeries, SignatureTreat } from '@/data/desserts';
import type { Juice } from '@/data/juices';

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function rectFromEvent(event: MouseEvent<HTMLElement>): OriginRect {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

export type ExpandedMenuItem =
  | {
      kind: 'series';
      originRect?: OriginRect;
      series: DessertSeries;
      variantIndex: number;
      showRouteCta?: boolean;
    }
  | {
      kind: 'treat';
      originRect?: OriginRect;
      treat: SignatureTreat;
    }
  | {
      kind: 'juice';
      originRect?: OriginRect;
      juice: Juice;
      showRouteCta?: boolean;
    };
