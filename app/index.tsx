import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleShadow}>WILDS</Text>
        <Text style={styles.title}>WILDS</Text>
      </View>
      <Text style={styles.tagline}>SURVIVAL OF THE SMARTEST</Text>

      <View style={styles.loginCard}>
        <TextInput 
          style={styles.input} 
          placeholder="EXPLORER EMAIL" 
          placeholderTextColor="#6B8E23"
          value={email} 
          onChangeText={setEmail} 
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="SECRET CODE" 
          placeholderTextColor="#6B8E23"
          secureTextEntry 
          value={password} 
          onChangeText={setPassword} 
        />

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/dashboard')}>
          <Text style={styles.buttonText}>START ADVENTURE</Text>
        </TouchableOpacity>
      </View>

      <Link href="/signup" style={styles.link}>
        <Text style={styles.linkText}>NEW EXPLORER? JOIN THE CAMP</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1A0E', justifyContent: 'center', alignItems: 'center' },
  titleContainer: { position: 'relative', marginBottom: 5 },
  title: { fontSize: 72, fontWeight: '900', color: '#FFD700' },
  titleShadow: { fontSize: 72, fontWeight: '900', color: '#B8860B', position: 'absolute', top: 4, left: 4 },
  tagline: { color: '#A9BA9D', fontSize: 12, fontWeight: 'bold', letterSpacing: 3, marginBottom: 40 },
  loginCard: { width: '85%', backgroundColor: '#1E392A', padding: 25, borderRadius: 30, borderWidth: 4, borderColor: '#2D5A27' },
  input: { backgroundColor: '#F5F5DC', height: 60, borderRadius: 15, paddingHorizontal: 20, marginBottom: 20, fontSize: 16, fontWeight: 'bold', color: '#1B3022', borderBottomWidth: 4, borderBottomColor: '#D2B48C' },
  button: { backgroundColor: '#FFD700', padding: 20, borderRadius: 20, alignItems: 'center', borderBottomWidth: 6, borderBottomColor: '#B8860B', marginTop: 10 },
  buttonText: { color: '#1B3022', fontSize: 20, fontWeight: '900' },
  link: { marginTop: 30 },
  linkText: { color: '#FFD700', fontWeight: 'bold', textDecorationLine: 'underline', fontSize: 14 }
});