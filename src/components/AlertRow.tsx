import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import DetailRow from '@/components/DetailRow';
import { Alert, AlertType } from '@/types/vehicle';

type Props = {
  alert: Alert;
  onPress: (id: string) => void;
};

function getSeverityColor(type: AlertType): string {
  switch (type) {
    case 'speeding': return '#EF4444';
    case 'idle':     return '#F97316';
    case 'offline':  return '#9CA3AF';
  }
}

function getTypeLabel(type: AlertType): string {
  switch (type) {
    case 'speeding': return 'Speeding';
    case 'idle':     return 'Idle';
    case 'offline':  return 'Offline';
  }
}

export default function AlertRow({ alert, onPress }: Props) {
  const [expanded, setExpanded] = useState(false);
  const color = getSeverityColor(alert.type);

  return (
    <TouchableOpacity
      style={[styles.row, { borderLeftColor: color }]}
      onPress={() => {
        onPress(alert.id);
        setExpanded(!expanded);
      }}
      activeOpacity={0.85}
    >
      {/* Collapsed header */}
      <View style={styles.header}>
        {/* Left: severity circle + text */}
        <View style={styles.headerLeft}>
          <View style={[styles.severityDot, { backgroundColor: color }]} />
          <View>
            <Text style={styles.typeLabel}>{getTypeLabel(alert.type)}</Text>
            <Text style={styles.vehicleName}>{alert.vehicleName}</Text>
          </View>
        </View>

        {/* Right: timestamp + unread dot + chevron */}
        <View style={styles.headerRight}>
          <Text style={styles.timestamp}>{alert.timestamp}</Text>
          {!alert.read && <View style={styles.unreadDot} />}
          <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
        </View>
      </View>

      {/* Expanded detail section */}
      {expanded && (
        <View style={styles.details}>
          <DetailRow label="Plate" value={alert.plateNumber} />
          <DetailRow label="Description" value={alert.description} />
          <DetailRow label="Driver" value={alert.driverName} showDivider={false} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },

  // Collapsed header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  severityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  vehicleName: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timestamp: {
    fontSize: 11,
    color: '#94A3B8',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2563EB',
  },
  chevron: {
    fontSize: 10,
    color: '#94A3B8',
  },

  // Expanded details
  details: {
    marginTop: 12,
  },
});
