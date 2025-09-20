export type CrimeData = {
  id: string;
  date: string;
  type: 'Theft' | 'Assault' | 'Burglary' | 'Vandalism' | 'Robbery';
  location: 'Downtown' | 'Suburbia' | 'Industrial Park' | 'Lakeside' | 'Northside';
  lat: number;
  lng: number;
};

export const mockCrimeData: CrimeData[] = [
  { id: '1', date: '2023-01-15', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '2', date: '2023-01-22', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '3', date: '2023-02-05', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '4', date: '2023-02-12', type: 'Burglary', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '5', date: '2023-03-01', type: 'Theft', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '6', date: '2023-03-08', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '7', date: '2023-03-15', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '8', date: '2023-04-02', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '9', date: '2023-04-09', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '10', date: '2023-04-16', type: 'Theft', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '11', date: '2023-05-01', type: 'Burglary', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '12', date: '2023-05-10', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '13', date: '2023-05-18', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '14', date: '2023-06-04', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '15', date: '2023-06-11', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '16', date: '2023-06-19', type: 'Burglary', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '17', date: '2023-07-02', type: 'Theft', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '18', date: '2023-07-09', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '19', date: '2023-07-15', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '20', date: '2023-08-01', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '21', date: '2023-08-10', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '22', date: '2023-08-20', type: 'Theft', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '23', date: '2023-09-03', type: 'Burglary', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '24', date: '2023-09-12', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '25', date: '2023-09-21', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '26', date: '2023-10-05', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '27', date: '2023-10-14', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '28', date: '2023-10-23', type: 'Burglary', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '29', date: '2023-11-01', type: 'Theft', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '30', date: '2023-11-10', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '31', date: '2023-11-19', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '32', date: '2023-12-03', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '33', date: '2023-12-12', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '34', date: '2023-12-21', type: 'Theft', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '35', date: '2024-01-05', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '36', date: '2024-01-12', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '37', date: '2024-01-20', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '38', date: '2024-02-02', type: 'Burglary', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '39', date: '2024-02-10', type: 'Theft', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '40', date: '2024-02-18', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '41', date: '2024-02-25', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '42', date: '2024-03-03', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '43', date: '2024-03-11', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '44', date: '2024-03-19', type: 'Theft', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '45', date: '2024-03-27', type: 'Burglary', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '46', date: '2024-04-05', type: 'Theft', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '47', date: '2024-04-14', type: 'Robbery', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '48', date: '2024-04-22', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '49', date: '2024-05-01', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '50', date: '2024-05-09', type: 'Burglary', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
  { id: '51', date: '2024-05-17', type: 'Theft', location: 'Lakeside', lat: 34.0522, lng: -118.4437 },
  { id: '52', date: '2024-05-25', type: 'Robbery', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '53', date: '2024-06-02', type: 'Theft', location: 'Northside', lat: 34.2522, lng: -118.2437 },
  { id: '54', date: '2024-06-10', type: 'Vandalism', location: 'Suburbia', lat: 34.1522, lng: -118.3437 },
  { id: '55', date: '2024-06-18', type: 'Assault', location: 'Downtown', lat: 34.0522, lng: -118.2437 },
  { id: '56', date: '2024-06-26', type: 'Theft', location: 'Industrial Park', lat: 33.9522, lng: -118.1437 },
];

export const locations = Array.from(new Set(mockCrimeData.map(d => d.location)));
