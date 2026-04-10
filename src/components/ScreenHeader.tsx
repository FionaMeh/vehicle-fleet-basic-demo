import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
};

export default function ScreenHeader({ title, subtitle, rightElement }: Props) {
  return (
    <>
      <SafeAreaView style={styles.safeTop} />
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle != null && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {rightElement != null && <View>{rightElement}</View>}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  safeTop: {
    backgroundColor: '#2563EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 2,
  },
});
