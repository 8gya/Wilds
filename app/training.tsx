import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { useRouter } from 'expo-router';

const MY_CLASSES = [
  { id: '1', title: 'Data Structures & Algorithms' },
  { id: '2', title: 'Networks & Data Communication' },
  { id: '3', title: 'Operating Systems' },
];

export default function TrainingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}><Text style={styles.backText}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>TRAINING</Text>
        <View style={styles.avatarMini}><Text>🐣</Text></View>
      </View>
      <FlatList 
        data={MY_CLASSES}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.woodenCard}>
            <Text style={styles.etchedText}>{item.title.toUpperCase()}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A0E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { fontSize: 26, fontWeight: '900', color: '#FFD700' },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2D5A27', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFD700' },
  backText: { color: '#FFD700', fontSize: 20, fontWeight: 'bold' },
  avatarMini: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#1E392A', borderWidth: 2, borderColor: '#FFD700', justifyContent: 'center', alignItems: 'center' },
  woodenCard: { backgroundColor: '#8B4513', height: 100, borderRadius: 15, marginBottom: 20, borderWidth: 4, borderColor: '#5D2E0B', justifyContent: 'center', alignItems: 'center' },
  etchedText: { color: '#3E1F07', fontSize: 18, fontWeight: '900', textAlign: 'center' }
});