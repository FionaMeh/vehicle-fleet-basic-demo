export type AlertType = 'speeding' | 'idle' | 'offline';

export type Vehicle = {
  id: string;
  name: string;
  plateNumber: string;
  status: 'Active' | 'idle' | 'Inactive';
  connectivity: 'online' | 'offline';
  driverName: string;
  lastUpdate: string;
  ignition: 'on' | 'off';
  speed: number;
  locationText: string;
};

export type Alert = {
  id: string;
  type: AlertType;
  vehicleName: string;
  plateNumber: string;
  driverName: string;
  timestamp: string;
  description: string;
  read: boolean;
};
