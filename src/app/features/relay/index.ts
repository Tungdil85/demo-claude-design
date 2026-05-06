// Public façade for the relay feature.
// Gateway, mapper, DTOs and mock data stay internal.

export { RelayService } from './relay.service';

export { RelayStatus } from './enums/relay-status.enum';
export { ParcelSize } from './enums/parcel-size.enum';

export type { RelayPoint, RecentParcel } from './models/relay-point.model';

export { CapacityBar } from './components/capacity-bar/capacity-bar';
export { FiltersBar } from './components/filters-bar/filters-bar';
export type { RelaySort, RelayStatusFilter } from './components/filters-bar/filters-bar';
export { FranceMap } from './components/france-map/france-map';
export { KpiCards } from './components/kpi-cards/kpi-cards';
export { RelayDetail } from './components/relay-detail/relay-detail';
export { RelayList } from './components/relay-list/relay-list';
export { Sparkline } from './components/sparkline/sparkline';
export { StatusPill } from './components/status-pill/status-pill';
