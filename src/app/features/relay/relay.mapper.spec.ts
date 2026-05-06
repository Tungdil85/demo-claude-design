import { ParcelSize } from './enums/parcel-size.enum';
import { RelayStatus } from './enums/relay-status.enum';
import { toRecentParcel, toRelayPoint } from './relay.mapper';
import { RecentParcelDto, RelayPointDto } from './dto/relay-point.dto';

describe('relay.mapper', () => {
  describe('toRelayPoint', () => {
    it('maps every status string to the matching enum', () => {
      const base: Omit<RelayPointDto, 'status'> = {
        id: 'PR-1', name: 'X', address: '', city: '', postal: '',
        capacity: 0, max: 0, hours: '', phone: '', manager: '',
        lastActivity: '', weeklyVolume: 0, x: 0, y: 0, type: '',
        openedSince: '', rating: 0, weeklyTrend: [],
      };
      expect(toRelayPoint({ ...base, status: 'open' }).status).toBe(RelayStatus.Open);
      expect(toRelayPoint({ ...base, status: 'full' }).status).toBe(RelayStatus.Full);
      expect(toRelayPoint({ ...base, status: 'closed' }).status).toBe(RelayStatus.Closed);
    });

    it('preserves all numeric and string fields verbatim', () => {
      const dto: RelayPointDto = {
        id: 'PR-42', name: 'Foo', address: '1 rue', city: 'Lyon', postal: '69000',
        status: 'open', capacity: 10, max: 100, hours: '08-18', phone: '0123',
        manager: 'M', lastActivity: 'il y a 2 min', weeklyVolume: 999,
        x: 50.5, y: 60.2, type: 'Tabac', openedSince: 'Jan', rating: 4.5,
        weeklyTrend: [1, 2, 3],
      };
      const m = toRelayPoint(dto);
      expect(m.id).toBe('PR-42');
      expect(m.x).toBe(50.5);
      expect(m.weeklyTrend).toEqual([1, 2, 3]);
    });
  });

  describe('toRecentParcel', () => {
    it('maps each size string to the matching enum', () => {
      const base: Omit<RecentParcelDto, 'size'> = {
        id: 'CA1', recipient: 'M.', status: 'À retirer', arrived: 'now',
      };
      expect(toRecentParcel({ ...base, size: 'petit' }).size).toBe(ParcelSize.Petit);
      expect(toRecentParcel({ ...base, size: 'moyen' }).size).toBe(ParcelSize.Moyen);
      expect(toRecentParcel({ ...base, size: 'gros' }).size).toBe(ParcelSize.Gros);
    });
  });
});
