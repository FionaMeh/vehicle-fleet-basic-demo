import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import DetailRow from '@/components/DetailRow';
import { Vehicle } from '@/types/vehicle';

type Props = {
  vehicle: Vehicle;
  onBadgePress: (id: string, pageY: number) => void;
  onCardPress?: () => void;
};

type BadgeStyle = {
  background: string;
  text: string;
};

function getStatusBadge(status: Vehicle['status']): BadgeStyle {
  switch (status) {
    case 'Active':   return { background: '#DCFCE7', text: '#166534' };
    case 'idle':     return { background: '#FEF9C3', text: '#854D0E' };
    case 'Inactive': return { background: '#F1F5F9', text: '#64748B' };
  }
}

export default function VehicleCard({ vehicle, onBadgePress, onCardPress }: Props) {
  const [expanded, setExpanded] = useState(false);
  const badgeRef = useRef<TouchableOpacity>(null);

  const badge = getStatusBadge(vehicle.status);
  const displayStatus = vehicle.status === 'idle' ? 'Idle' : vehicle.status;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        onCardPress?.();
        setExpanded(!expanded);
      }}
      activeOpacity={0.85}
    >
      {/* Row 1: name + status badge */}
      <View style={styles.topRow}>
        <Text style={styles.vehicleName}>{vehicle.name}</Text>
        <TouchableOpacity
          ref={badgeRef}
          style={[styles.badge, { backgroundColor: badge.background }]}
          onPress={() => {
            badgeRef.current?.measure((x, y, width, height, pageX, pageY) => {
              onBadgePress(vehicle.id, pageY + height + 4);
            });
          }}
          activeOpacity={0.75}
          hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
        >
          <Text style={[styles.badgeText, { color: badge.text }]}>
            {displayStatus} ▼
          </Text>
        </TouchableOpacity>
      </View>

      {/* Row 2: plate number */}
      <Text style={styles.plateNumber}>{vehicle.plateNumber}</Text>

      {/* Row 3: driver + updated + chevron */}
      <View style={styles.bottomRow}>
        <Text style={styles.driverText}>Driver: {vehicle.driverName}</Text>
        <View style={styles.updatedGroup}>
          <Text style={styles.updatedText}>Updated {vehicle.lastUpdate}</Text>
          <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
        </View>
      </View>

      {/* Expanded detail rows */}
      {expanded && (
        <>
          <View style={styles.divider} />
          <DetailRow label="Ignition" value={vehicle.ignition === 'on' ? 'On' : 'Off'} />
          <DetailRow label="Speed" value={`${vehicle.speed} mph`} />
          <DetailRow label="Location" value={vehicle.locationText} showDivider={false} />
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E2E8F0',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  // Collapsed rows
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vehicleName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1E293B',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  plateNumber: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  driverText: {
    fontSize: 13,
    color: '#64748B',
  },
  updatedGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  updatedText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  chevron: {
    fontSize: 10,
    color: '#94A3B8',
  },

  // Expanded rows
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginTop: 12,
    marginBottom: 10,
  },
});
