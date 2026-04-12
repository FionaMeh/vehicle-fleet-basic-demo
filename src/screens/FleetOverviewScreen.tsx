import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const API_BASE = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

import ScreenHeader from '@/components/ScreenHeader';
import VehicleCard from '@/components/VehicleCard';
import { RootStackParamList, TabParamList } from '@/types/navigation';
import { Vehicle } from '@/types/vehicle';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'FleetOverview'>,
  NativeStackScreenProps<RootStackParamList>
>;

type FilterValue = 'all' | 'online' | 'offline';

export default function FleetOverviewScreen({ navigation }: Props) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [vehicleList, setVehicleList] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownY, setDropdownY] = useState(0);

  useEffect(() => {
    fetch(`${API_BASE}/api/vehicles`)
      .then(res => res.json())
      .then((data: Vehicle[]) => setVehicleList(data))
      .catch(err => console.error('Vehicles fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleBadgePress = (id: string, y: number) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
    } else {
      setOpenDropdownId(id);
      setDropdownY(y);
    }
  };

  function handleStatusChange(id: string, s: string) {
    const status = (s === 'Idle' ? 'idle' : s) as Vehicle['status'];
    const connectivity: Vehicle['connectivity'] = s === 'Inactive' ? 'offline' : 'online';
    setVehicleList(prev =>
      prev.map(v => v.id === id ? { ...v, status, connectivity } : v)
    );
  }

  const totalCount = vehicleList.length;
  const onlineCount = vehicleList.filter(v => v.connectivity === 'online').length;
  const offlineCount = vehicleList.filter(v => v.connectivity === 'offline').length;

  const filteredVehicles = activeFilter === 'all'
    ? vehicleList
    : vehicleList.filter(v => v.connectivity === activeFilter);

  if (loading) {
    return (
      <View style={styles.root}>
        <ScreenHeader title="Fleet Overview" subtitle="Live vehicle status" />
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <TouchableWithoutFeedback onPress={() => setOpenDropdownId(null)}>
      <View style={styles.root}>
        <ScreenHeader
          title="Fleet Overview"
          subtitle="Live vehicle status"
          rightElement={
            <TouchableOpacity activeOpacity={0.75} onPress={() => navigation.navigate('Settings')}>
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>
          }
        />

        {/* Summary stats */}
        <View style={styles.statsRow}>
          <TouchableOpacity
            style={[styles.statCard, activeFilter === 'all' && styles.statCardActive]}
            onPress={() => setActiveFilter('all')}
            activeOpacity={0.75}
          >
            <Text style={styles.statNumber}>{totalCount}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.statCard, activeFilter === 'online' && styles.statCardActive]}
            onPress={() => setActiveFilter('online')}
            activeOpacity={0.75}
          >
            <View style={styles.statNumberRow}>
              <View style={[styles.statusDot, { backgroundColor: '#22C55E' }]} />
              <Text style={[styles.statNumber, { color: '#166534' }]}>{onlineCount}</Text>
            </View>
            <Text style={styles.statLabel}>Online</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.statCard, activeFilter === 'offline' && styles.statCardActive]}
            onPress={() => setActiveFilter('offline')}
            activeOpacity={0.75}
          >
            <View style={styles.statNumberRow}>
              <View style={[styles.statusDot, { backgroundColor: '#94A3B8' }]} />
              <Text style={[styles.statNumber, { color: '#64748B' }]}>{offlineCount}</Text>
            </View>
            <Text style={styles.statLabel}>Offline</Text>
          </TouchableOpacity>
        </View>

        {/* Vehicle list */}
        <FlatList
          data={filteredVehicles}
          keyExtractor={(item: Vehicle) => item.id}
          renderItem={({ item }) => (
            <VehicleCard
              vehicle={item}
              onBadgePress={handleBadgePress}
              onCardPress={() => setOpenDropdownId(null)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={false}
        />

        {/* Inline status dropdown rendered outside FlatList */}
        {openDropdownId !== null && (
          <View style={{
            position: 'absolute',
            top: dropdownY,
            right: 20,
            zIndex: 999,
            elevation: 10,
            backgroundColor: '#FFFFFF',
            borderRadius: 10,
            borderWidth: 0.5,
            borderColor: '#E2E8F0',
            minWidth: 140,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.10,
            shadowRadius: 8,
          }}>
            {['Active', 'Idle', 'Inactive'].map((s, i) => (
              <TouchableOpacity
                key={s}
                onPress={() => {
                  handleStatusChange(openDropdownId, s);
                  setOpenDropdownId(null);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderBottomWidth: i < 2 ? 0.5 : 0,
                  borderBottomColor: '#F1F5F9',
                  gap: 10,
                }}>
                <View style={{
                  width: 8, height: 8, borderRadius: 4,
                  backgroundColor: s === 'Active' ? '#22C55E'
                    : s === 'Idle' ? '#FACC15' : '#9CA3AF'
                }} />
                <Text style={{
                  fontSize: 13,
                  color: '#1E293B',
                  fontWeight: vehicleList.find(v => v.id === openDropdownId)
                    ?.status === s ? '600' : '400'
                }}>{s}</Text>
                {vehicleList.find(v => v.id === openDropdownId)
                  ?.status === s && (
                  <Text style={{
                    marginLeft: 'auto',
                    color: '#2563EB',
                    fontSize: 12
                  }}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  menuIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  // Stats row
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  statCardActive: {
    borderColor: '#2563EB',
  },
  statNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },

  // List
  list: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    overflow: 'visible',
  },
});
