import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

// Full list from your sketches
const RANKINGS = [
  { id: '1', name: '8GYAA', score: '150.5', rank: '#1', icon: '🦁' },
  { id: '2', name: 'HASDES', score: '142.2', rank: '#2', icon: '🐯' },
  { id: '3', name: 'DR.SPELUNKY', score: '120.0', rank: '#3', icon: '🦊' },
  { id: '4', name: 'MADSTONE', score: '98.4', rank: '#4', icon: '🐻' },
  { id: '5', name: 'WKAY', score: '85.1', rank: '#5', icon: '🐼' },
  { id: '6', name: 'KODJI', score: '70.3', rank: '#6', icon: '🐺' },
];

export default function LeaderboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>RANKINGS</Text>
        <View style={{width: 40}} />
      </View>

      <FlatList 
        data={RANKINGS}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <View style={styles.rankRow}>
            <Text style={styles.rankNum}>{item.rank}</Text>
            <View style={styles.rankCard}>
              <Text style={styles.userName}>{item.name}</Text>
              <Text style={styles.userScore}>{item.score} XP</Text>
            </View>
            <View style={styles.rankIcon}><Text>{item.icon}</Text></View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A0E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2D5A27', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFD700' },
  backText: { color: '#FFD700', fontSize: 20, fontWeight: 'bold' },
  title: { fontSize: 32, fontWeight: '900', color: '#FFD700' },
  rankRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 10 },
  rankNum: { color: '#FFD700', fontSize: 20, fontWeight: '900', width: 45 },
  rankCard: { flex: 1, backgroundColor: '#1E392A', padding: 18, borderRadius: 30, borderWidth: 3, borderColor: '#2D5A27', flexDirection: 'row', justifyContent: 'space-between' },
  userName: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  userScore: { color: '#FFD700', fontWeight: '900', fontSize: 14 },
  rankIcon: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#2D5A27', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFD700' }
});