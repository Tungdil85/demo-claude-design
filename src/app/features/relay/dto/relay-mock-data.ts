import { RecentParcelDto, RelayPointDto } from './relay-point.dto';

export const RELAY_POINTS_MOCK: RelayPointDto[] = [
  { id: 'PR-0142', name: 'Tabac Le Central', address: '12 rue de Rivoli', city: 'Paris', postal: '75001', status: 'open', capacity: 142, max: 200, hours: '07:00 – 21:00', phone: '01 42 33 21 09', manager: 'Sophie Laurent', lastActivity: 'il y a 4 min', weeklyVolume: 1247, x: 50.2, y: 28.5, type: 'Tabac-Presse', openedSince: 'Mars 2021', rating: 4.7, weeklyTrend: [42, 51, 38, 60, 47, 55, 49] },
  { id: 'PR-0287', name: 'Boulangerie Marius', address: '8 cours Lieutaud', city: 'Marseille', postal: '13006', status: 'full', capacity: 198, max: 200, hours: '06:30 – 19:30', phone: '04 91 54 78 12', manager: 'Marius Pellegrini', lastActivity: 'il y a 11 min', weeklyVolume: 1583, x: 56.5, y: 84.5, type: 'Boulangerie', openedSince: 'Juin 2019', rating: 4.5, weeklyTrend: [55, 62, 58, 70, 65, 72, 68] },
  { id: 'PR-0061', name: 'Maison de la Presse', address: '24 rue de la République', city: 'Lyon', postal: '69002', status: 'open', capacity: 87, max: 180, hours: '07:30 – 20:00', phone: '04 78 42 11 56', manager: 'Thierry Vasseur', lastActivity: 'il y a 2 min', weeklyVolume: 932, x: 60.5, y: 60.5, type: 'Tabac-Presse', openedSince: 'Sept. 2020', rating: 4.8, weeklyTrend: [35, 42, 38, 47, 41, 45, 39] },
  { id: 'PR-0334', name: 'Épicerie Bordelaise', address: "47 cours de l'Intendance", city: 'Bordeaux', postal: '33000', status: 'open', capacity: 64, max: 150, hours: '08:00 – 20:30', phone: '05 56 81 22 47', manager: 'Camille Fournier', lastActivity: 'il y a 23 min', weeklyVolume: 681, x: 32.5, y: 71.5, type: 'Épicerie', openedSince: 'Janv. 2022', rating: 4.6, weeklyTrend: [22, 28, 25, 31, 27, 30, 26] },
  { id: 'PR-0512', name: 'Le Comptoir Lillois', address: '15 place Rihour', city: 'Lille', postal: '59000', status: 'closed', capacity: 0, max: 220, hours: "Fermé jusqu'au 8 mai", phone: '03 20 31 45 92', manager: 'Romain Dubois', lastActivity: 'il y a 2 jours', weeklyVolume: 0, x: 56, y: 9, type: 'Café-Tabac', openedSince: 'Avril 2018', rating: 4.4, weeklyTrend: [0, 0, 0, 0, 0, 0, 0] },
  { id: 'PR-0078', name: 'Tabac de la Gare', address: '3 place Pierre Sémard', city: 'Toulouse', postal: '31000', status: 'full', capacity: 175, max: 175, hours: '06:00 – 22:00', phone: '05 61 62 38 14', manager: 'Nadia Khelifi', lastActivity: 'il y a 7 min', weeklyVolume: 1421, x: 47, y: 80, type: 'Tabac-Presse', openedSince: 'Févr. 2020', rating: 4.3, weeklyTrend: [58, 64, 60, 68, 62, 70, 65] },
  { id: 'PR-0203', name: "Press' Atlantique", address: '21 rue Crébillon', city: 'Nantes', postal: '44000', status: 'open', capacity: 112, max: 180, hours: '07:00 – 19:30', phone: '02 40 47 28 91', manager: 'Yann Le Goff', lastActivity: 'il y a 14 min', weeklyVolume: 1105, x: 25, y: 51, type: 'Tabac-Presse', openedSince: 'Nov. 2021', rating: 4.6, weeklyTrend: [38, 44, 40, 49, 43, 47, 42] },
  { id: 'PR-0419', name: 'Le Strasbourg Centre', address: '14 rue des Grandes Arcades', city: 'Strasbourg', postal: '67000', status: 'open', capacity: 53, max: 160, hours: '08:00 – 19:00', phone: '03 88 32 14 76', manager: 'Léa Müller', lastActivity: 'il y a 31 min', weeklyVolume: 542, x: 84, y: 28, type: 'Boulangerie', openedSince: 'Mai 2022', rating: 4.5, weeklyTrend: [18, 22, 20, 25, 21, 24, 19] },
  { id: 'PR-0156', name: 'Côté Niçois', address: '9 avenue Jean Médecin', city: 'Nice', postal: '06000', status: 'full', capacity: 188, max: 190, hours: '07:30 – 20:00', phone: '04 93 87 22 53', manager: 'Antoine Garcia', lastActivity: 'il y a 9 min', weeklyVolume: 1672, x: 81, y: 84, type: 'Épicerie', openedSince: 'Juill. 2019', rating: 4.7, weeklyTrend: [60, 67, 63, 72, 66, 74, 69] },
  { id: 'PR-0394', name: 'Tabac Rennais', address: '4 quai Châteaubriand', city: 'Rennes', postal: '35000', status: 'open', capacity: 91, max: 170, hours: '07:00 – 19:30', phone: '02 99 78 45 21', manager: 'Élise Tanguy', lastActivity: 'il y a 6 min', weeklyVolume: 856, x: 24, y: 36, type: 'Tabac-Presse', openedSince: 'Oct. 2020', rating: 4.4, weeklyTrend: [30, 35, 32, 39, 34, 37, 33] },
  { id: 'PR-0625', name: "Press' Montpellier", address: '27 rue de la Loge', city: 'Montpellier', postal: '34000', status: 'open', capacity: 108, max: 180, hours: '07:30 – 20:30', phone: '04 67 54 33 88', manager: 'Karim Belkacem', lastActivity: 'il y a 18 min', weeklyVolume: 1023, x: 51, y: 81, type: 'Tabac-Presse', openedSince: 'Mars 2022', rating: 4.5, weeklyTrend: [36, 41, 38, 45, 40, 43, 39] },
  { id: 'PR-0471', name: 'Boulangerie de Reims', address: "11 place Drouet d'Erlon", city: 'Reims', postal: '51100', status: 'closed', capacity: 0, max: 150, hours: 'Fermé — congés annuels', phone: '03 26 47 88 12', manager: 'Patrick Henriot', lastActivity: 'il y a 5 jours', weeklyVolume: 0, x: 64, y: 19, type: 'Boulangerie', openedSince: 'Août 2018', rating: 4.2, weeklyTrend: [0, 0, 0, 0, 0, 0, 0] },
  { id: 'PR-0238', name: 'Le Dijonnais', address: '6 rue de la Liberté', city: 'Dijon', postal: '21000', status: 'open', capacity: 76, max: 160, hours: '07:30 – 19:30', phone: '03 80 30 22 41', manager: 'Hélène Charbonnier', lastActivity: 'il y a 12 min', weeklyVolume: 712, x: 68, y: 47, type: 'Café-Tabac', openedSince: 'Juin 2021', rating: 4.6, weeklyTrend: [25, 30, 27, 33, 29, 32, 28] },
  { id: 'PR-0552', name: 'Épicerie Grenobloise', address: '18 rue de Bonne', city: 'Grenoble', postal: '38000', status: 'open', capacity: 134, max: 180, hours: '08:00 – 20:00', phone: '04 76 44 18 35', manager: 'Mathieu Roussel', lastActivity: 'il y a 3 min', weeklyVolume: 1198, x: 72, y: 64, type: 'Épicerie', openedSince: 'Déc. 2020', rating: 4.7, weeklyTrend: [42, 48, 44, 52, 47, 50, 45] },
  { id: 'PR-0683', name: 'Tabac du Vieux Port', address: '32 quai du Port', city: 'Marseille', postal: '13002', status: 'open', capacity: 95, max: 170, hours: '06:30 – 21:30', phone: '04 91 90 12 67', manager: 'Vincent Andreani', lastActivity: 'il y a 8 min', weeklyVolume: 967, x: 56, y: 84, type: 'Tabac-Presse', openedSince: 'Févr. 2021', rating: 4.5, weeklyTrend: [33, 38, 35, 41, 37, 40, 36] },
];

export const RECENT_PARCELS_MOCK: Record<string, RecentParcelDto[]> = {
  'PR-0142': [
    { id: 'CA8847291FR', recipient: 'M. Dubois', status: 'À retirer', arrived: 'il y a 2h', size: 'moyen' },
    { id: 'CA8847156FR', recipient: 'Mme Lefèvre', status: 'À retirer', arrived: 'il y a 3h', size: 'petit' },
    { id: 'CA8846902FR', recipient: 'M. Bernard', status: 'Retiré', arrived: 'hier', size: 'gros' },
    { id: 'CA8846781FR', recipient: 'Mme Roux', status: 'Retiré', arrived: 'hier', size: 'petit' },
  ],
  'PR-0287': [
    { id: 'CA8847823FR', recipient: 'M. Pagnol', status: 'À retirer', arrived: 'il y a 1h', size: 'gros' },
    { id: 'CA8847811FR', recipient: 'Mme Castellani', status: 'À retirer', arrived: 'il y a 2h', size: 'moyen' },
    { id: 'CA8847702FR', recipient: 'M. Aubert', status: 'Retiré', arrived: 'ce matin', size: 'petit' },
  ],
  'PR-0061': [
    { id: 'CA8847445FR', recipient: 'M. Chevalier', status: 'À retirer', arrived: 'il y a 30 min', size: 'petit' },
    { id: 'CA8847221FR', recipient: 'Mme Girard', status: 'Retiré', arrived: 'il y a 4h', size: 'moyen' },
  ],
};
