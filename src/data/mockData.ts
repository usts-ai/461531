// Données mockées pour le dashboard de pharmacie
export interface Product {
  id: number;
  name: string;
  stock: number;
  threshold: number;
  category: string;
  lastRestocked: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  patientId: string;
  medicationName: string;
  dosage: string;
  doctor: string;
  date: string;
  status: 'En attente' | 'Validée' | 'Délivrée' | 'Annulée';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  lastVisit: string;
  prescriptionCount: number;
  profileImage: string;
}

export interface SalesData {
  month: string;
  montant: number;
}

export const stockData: Product[] = [
  { id: 1, name: 'Doliprane 1000mg', stock: 120, threshold: 20, category: 'Analgésique', lastRestocked: '02/08/2025' },
  { id: 2, name: 'Amoxicilline 500mg', stock: 45, threshold: 15, category: 'Antibiotique', lastRestocked: '28/07/2025' },
  { id: 3, name: 'Smecta', stock: 78, threshold: 25, category: 'Anti-diarrhéique', lastRestocked: '25/07/2025' },
  { id: 4, name: 'Ventoline', stock: 12, threshold: 10, category: 'Bronchodilatateur', lastRestocked: '01/08/2025' },
  { id: 5, name: 'Spasfon', stock: 8, threshold: 15, category: 'Antispasmodique', lastRestocked: '20/07/2025' },
  { id: 6, name: 'Biseptine', stock: 32, threshold: 10, category: 'Antiseptique', lastRestocked: '30/07/2025' },
];

export const prescriptionData: Prescription[] = [
  { id: 'PRE-2025-001', patientName: 'Sophie Martin', patientId: 'PAT-2025-042', medicationName: 'Doliprane 1000mg', dosage: '1 comprimé 3x/jour', doctor: 'Dr. Dubois', date: '01/08/2025', status: 'Validée' },
  { id: 'PRE-2025-002', patientName: 'Thomas Bernard', patientId: 'PAT-2025-078', medicationName: 'Amoxicilline 500mg', dosage: '1 comprimé 2x/jour', doctor: 'Dr. Lambert', date: '01/08/2025', status: 'En attente' },
  { id: 'PRE-2025-003', patientName: 'Marie Petit', patientId: 'PAT-2025-023', medicationName: 'Lévothyrox 100mcg', dosage: '1 comprimé le matin', doctor: 'Dr. Richard', date: '31/07/2025', status: 'Délivrée' },
  { id: 'PRE-2025-004', patientName: 'Laurent Dupont', patientId: 'PAT-2025-056', medicationName: 'Ventoline', dosage: '2 inhalations si besoin', doctor: 'Dr. Moreau', date: '31/07/2025', status: 'En attente' },
  { id: 'PRE-2025-005', patientName: 'Camille Durand', patientId: 'PAT-2025-112', medicationName: 'Solupred 20mg', dosage: '1 comprimé pendant 5 jours', doctor: 'Dr. Dubois', date: '30/07/2025', status: 'Validée' },
];

export const patientData: Patient[] = [
  { id: 'PAT-2025-042', name: 'Sophie Martin', age: 38, lastVisit: '01/08/2025', prescriptionCount: 5, profileImage: 'https://images.pexels.com/photos/4498361/pexels-photo-4498361.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'PAT-2025-078', name: 'Thomas Bernard', age: 45, lastVisit: '01/08/2025', prescriptionCount: 2, profileImage: 'https://images.pexels.com/photos/1181391/pexels-photo-1181391.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'PAT-2025-023', name: 'Marie Petit', age: 62, lastVisit: '31/07/2025', prescriptionCount: 8, profileImage: 'https://images.pexels.com/photos/3828977/pexels-photo-3828977.jpeg?auto=compress&cs=tinysrgb&w=400' },
  { id: 'PAT-2025-056', name: 'Laurent Dupont', age: 29, lastVisit: '31/07/2025', prescriptionCount: 1, profileImage: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400' },
];

export const salesData: SalesData[] = [
  { month: 'Jan', montant: 12400 },
  { month: 'Fév', montant: 13500 },
  { month: 'Mars', montant: 15200 },
  { month: 'Avr', montant: 14100 },
  { month: 'Mai', montant: 13800 },
  { month: 'Juin', montant: 15800 },
  { month: 'Juil', montant: 16500 },
  { month: 'Août', montant: 4200 },
];

export const alertsCount = {
  stock: 2,
  prescriptions: 5,
  interactions: 1,
};
