import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header with Title and Add Friend Button */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>WILDS</Text>
          <TouchableOpacity style={styles.addFriendBtn}>
            <Text style={styles.addFriendText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* Central Avatar Section */}
        <View style={styles.avatarOuterCircle}>
          <TouchableOpacity style={styles.avatarInnerCircle}>
            <Image 
              source={require('../assets/creature1.jpg')} 
              style={styles.avatarImage} 
            />
          </TouchableOpacity>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>LEVEL 1</Text>
          </View>
        </View>

        {/* Menu Stack */}
        <View style={styles.menuStack}>
          <TouchableOpacity 
            style={styles.menuItem} 
            onPress={() => router.push('/training')}
          >
            <Text style={styles.menuItemText}>TRAINING</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, {borderColor: '#00FFFF'}]} 
            onPress={() => router.push('/leaderboard')}
          >
            <Text style={styles.menuItemText}>LEADERBOARD</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuItem, {borderColor: '#FF69B4'}]} 
            onPress={() => router.push('/shop')}
          >
            <Text style={styles.menuItemText}>SHOP PAGE</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row */}
        <View style={styles.statRow}>
          <Text style={styles.statText}>💎 GEMS: 0</Text>
          <Text style={styles.statText}>⭐ XP: 0</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A0E' },
  scrollContent: { alignItems: 'center', paddingBottom: 40 },
  header: { 
    width: '90%', 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 20,
    marginBottom: 30
  },
  headerTitle: { fontSize: 32, fontWeight: '900', color: '#FFD700' },
  addFriendBtn: { 
    width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#2D5A27', 
    justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#FFD700' 
  },
  addFriendText: { color: '#FFD700', fontSize: 24, fontWeight: 'bold' },
  
  // Avatar Styling
  avatarOuterCircle: { 
    width: 220, height: 220, borderRadius: 110, backgroundColor: '#1E392A',
    justifyContent: 'center', alignItems: 'center', borderWidth: 6, borderColor: '#2D5A27',
    marginBottom: 40
  },
  avatarInnerCircle: { 
    width: 180, height: 180, borderRadius: 90, backgroundColor: '#2D5A27',
    justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#FFD700',
    overflow: 'hidden' // This is key to keeping the image inside the circle
  },
  avatarImage: {
    width: '100%', // Fills the inner circle width
    height: '100%', // Fills the inner circle height
    resizeMode: 'cover' // This makes the image fill the circle completely
  },
  statusBadge: { 
    position: 'absolute', bottom: -10, backgroundColor: '#FFD700', 
    paddingHorizontal: 20, paddingVertical: 5, borderRadius: 20 
  },
  statusText: { color: '#1B3022', fontWeight: '900', fontSize: 14 },

  // Navigation Buttons
  menuStack: { width: '85%', gap: 20 },
  menuItem: { 
    backgroundColor: '#1E392A', padding: 22, borderRadius: 50, 
    borderWidth: 4, borderColor: '#FFD700', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3
  },
  menuItemText: { color: '#fff', fontSize: 20, fontWeight: '900', letterSpacing: 2 },
  
  // Stats
  statRow: { flexDirection: 'row', gap: 30, marginTop: 40 },
  statText: { color: '#A9BA9D', fontWeight: 'bold', fontSize: 16 }
});