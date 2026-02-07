import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';

const SHOP_ITEMS = [
  { id: '1', name: 'SUN HAT', price: '5', icon: '👒' },
  { id: '2', name: 'PROPELLER CAP', price: '10', icon: '🚁' },
  { id: '3', name: 'WILD CROWN', price: '50', icon: '👑' },
];

export default function ShopScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.shopHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}><Text style={styles.backText}>←</Text></TouchableOpacity>
        <Text style={styles.title}>SHOPPE</Text>
        <Text style={styles.gemText}>💎 14</Text>
      </View>
      <FlatList 
        data={SHOP_ITEMS}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.shopCard}>
            <View style={styles.itemBox}><Text style={{fontSize: 40}}>{item.icon}</Text></View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <View style={styles.priceTag}><Text style={styles.priceText}>💎 {item.price}</Text></View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A0E' },
  shopHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2D5A27', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFD700' },
  backText: { color: '#FFD700', fontSize: 24, fontWeight: 'bold' },
  title: { fontSize: 32, fontWeight: '900', color: '#FFD700' },
  gemText: { color: '#00FFFF', fontWeight: '900', fontSize: 18 },
  shopCard: { backgroundColor: '#1E392A', padding: 15, borderRadius: 25, marginBottom: 20, flexDirection: 'row', gap: 20, borderWidth: 4, borderColor: '#2D5A27' },
  itemBox: { width: 90, height: 90, backgroundColor: '#2D5A27', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFD700' },
  itemInfo: { flex: 1, justifyContent: 'center' },
  itemName: { color: '#fff', fontSize: 18, fontWeight: '900', marginBottom: 8 },
  priceTag: { backgroundColor: '#FFD700', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, alignSelf: 'flex-start' },
  priceText: { color: '#1B3022', fontWeight: '900' }
});