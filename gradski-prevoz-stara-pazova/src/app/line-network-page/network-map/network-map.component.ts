import { Component, ElementRef, afterRenderEffect, computed, input, linkedSignal, output, viewChild } from '@angular/core';
import { BusStop, Line, MapBusStop, NetworkMap } from '../../shared/models/timetable.model';
import { DEFAULT_MAP_SCALE, MAX_MAP_SCALE, WHOLE_ROUTE_MAP_MARGIN } from '../../shared/constants/map';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-network-map',
  imports: [LineColorPipe],
  templateUrl: './network-map.component.html',
  styleUrl: './network-map.component.scss',
})
export class NetworkMapComponent {
  constructor() {
    afterRenderEffect(() => {
      const scale = this.scale();
      const zoomFocus = this.zoomFocus();
      const viewport = this.viewport().nativeElement;
      const viewportRect = viewport.getBoundingClientRect();
      const screenPoint = zoomFocus.screenPoint ?? getCenter(viewportRect);
      viewport.scrollLeft = zoomFocus.mapPoint.x * scale - (screenPoint.x - viewportRect.left);
      viewport.scrollTop = zoomFocus.mapPoint.y * scale - (screenPoint.y - viewportRect.top);
    });
  }

  readonly map = input.required<NetworkMap>();
  readonly line = input<Line>();
  readonly selectedBusStop = input<BusStop | null>(null);
  readonly selectBusStop = output<BusStop>();

  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly canvas = viewChild.required<ElementRef<HTMLElement>>('canvas');
  private pinch: Pinch | null = null;
  private isDragging = false;

  readonly scale = linkedSignal({
    source: this.map,
    computation: () => DEFAULT_MAP_SCALE
  });

  readonly isWholeRoute = linkedSignal({
    source: this.map,
    computation: () => false
  });

  private readonly zoomFocus = linkedSignal<NetworkMap, ZoomFocus>({
    source: this.map,
    computation: (map: NetworkMap) => ({ mapPoint: map.center })
  });

  readonly canZoomIn = computed(() => this.scale() < MAX_MAP_SCALE);

  readonly busStops = computed(
    () => (this.map().busStops ?? []).map(
      (mapBusStop: MapBusStop) => ({
        ...mapBusStop,
        busStop: this.line()?.directions[0].busStops.find(
          (busStop: BusStop) => busStop.order === mapBusStop.busStopOrder
        )!
      })
    )
  );

  zoomIn(): void {
    this.zoomAroundCenter(this.scale() < DEFAULT_MAP_SCALE ? DEFAULT_MAP_SCALE : MAX_MAP_SCALE);
  }

  zoomOut(): void {
    this.zoomAroundCenter(this.scale() > DEFAULT_MAP_SCALE ? DEFAULT_MAP_SCALE : this.getWholeRouteScale());
  }

  startPinch(event: TouchEvent): void {
    if (event.touches.length === 2) {
      this.pinch = {
        distance: getTouchDistance(event.touches),
        scale: this.scale(),
        mapPoint: this.getMapPoint(getTouchMidpoint(event.touches))
      };
    }
  }

  movePinch(event: TouchEvent): void {
    if (this.pinch) {
      event.preventDefault();
      this.zoom(
        this.pinch.scale * getTouchDistance(event.touches) / this.pinch.distance,
        { mapPoint: this.pinch.mapPoint, screenPoint: getTouchMidpoint(event.touches) }
      );
    }
  }

  endPinch(): void {
    this.pinch = null;
  }

  startDrag(event: MouseEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  moveDrag(event: MouseEvent): void {
    if (this.isDragging) {
      const viewport = this.viewport().nativeElement;
      viewport.scrollLeft -= event.movementX;
      viewport.scrollTop -= event.movementY;
    }
  }

  endDrag(): void {
    this.isDragging = false;
  }

  emitSelectBusStop(busStop: BusStop): void {
    this.selectBusStop.emit(busStop);
  }

  private zoom(
    scale: number,
    zoomFocus: ZoomFocus
  ): void {
    const wholeRouteScale = this.getWholeRouteScale();
    const limitedScale = Math.min(Math.max(scale, wholeRouteScale), MAX_MAP_SCALE);
    this.scale.set(limitedScale);
    this.isWholeRoute.set(limitedScale === wholeRouteScale);
    this.zoomFocus.set(zoomFocus);
  }

  private zoomAroundCenter(scale: number): void {
    this.zoom(
      scale,
      { mapPoint: this.getMapPoint(getCenter(this.viewport().nativeElement.getBoundingClientRect())) }
    );
  }

  private getWholeRouteScale(): number {
    const viewport = this.viewport().nativeElement;
    return Math.min(
      (viewport.clientWidth - 2 * WHOLE_ROUTE_MAP_MARGIN) / this.map().width,
      (viewport.clientHeight - 2 * WHOLE_ROUTE_MAP_MARGIN) / this.map().height
    );
  }

  private getMapPoint(screenPoint: Point): Point {
    const canvasRect = this.canvas().nativeElement.getBoundingClientRect();
    return {
      x: (screenPoint.x - canvasRect.left) / this.scale(),
      y: (screenPoint.y - canvasRect.top) / this.scale()
    };
  }
}

interface Point {
  x: number;
  y: number;
}

interface ZoomFocus {
  mapPoint: Point;
  screenPoint?: Point;
}

interface Pinch {
  distance: number;
  scale: number;
  mapPoint: Point;
}

function getTouchDistance(touches: TouchList): number {
  return Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
}

function getTouchMidpoint(touches: TouchList): Point {
  return {
    x: (touches[0].clientX + touches[1].clientX) / 2,
    y: (touches[0].clientY + touches[1].clientY) / 2
  };
}

function getCenter(rect: DOMRect): Point {
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}
