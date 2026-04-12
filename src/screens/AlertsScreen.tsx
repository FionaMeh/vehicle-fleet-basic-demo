import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const API_BASE = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

import ScreenHeader from '@/components/ScreenHeader';

import AlertRow from '@/components/AlertRow';
import { TabParamList } from '@/types/navigation';
import { Alert } from '@/types/vehicle';

type Props = BottomTabScreenProps<TabParamList, 'Alerts'>;

export default function AlertsScreen({ navigation }: Props) {
  const [alertList, setAlertList] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/alerts`)
      .then(res => res.json())
      .then((data: Alert[]) => {
const unread = data.filter(a => !a.read);
        const read = data.filter(a => a.read);
        setAlertList([...unread, ...read]);
      })
      .catch(err => console.error('Alerts fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const unreadCount = alertList.filter(a => !a.read).length;

  useEffect(() => {
    navigation.setOptions({
      tabBarBadge: unreadCount > 0 ? unreadCount : undefined,
    });
  }, [unreadCount]);

  function handleMarkAsRead(id: string) {
    setAlertList(prev =>
      prev.map(a => a.id === id ? { ...a, read: true } : a)
    );
  }

  const handleClearAll = () => {
    setAlertList(prev => prev.map(a => ({ ...a, read: true })));
  };

  if (loading) {
    return (
      <View style={styles.root}>
        <ScreenHeader title="Alerts" subtitle="Loading..." />
        <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScreenHeader
        title="Alerts"
        subtitle={`${unreadCount} unread`}
        rightElement={
          unreadCount > 0 ? (
            <TouchableOpacity onPress={handleClearAll} activeOpacity={0.75}>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          ) : undefined
        }
      />

      {/* Alert list */}
      <FlatList
        data={alertList}
        keyExtractor={(item: Alert) => item.id}
        renderItem={({ item }) => (
          <View style={item.read ? styles.readItem : undefined}>
            <AlertRow alert={item} onPress={handleMarkAsRead} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  // Read items
  readItem: {
    opacity: 0.5,
  },
  clearAll: {
    fontSize: 13,
    color: '#FFFFFF',
  },
});
