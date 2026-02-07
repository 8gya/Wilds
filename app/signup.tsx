import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCreature, setSelectedCreature] = useState<string | null>(null);
  const router = useRouter();

  const handleSignUp = () => {
    if (!selectedCreature) {
      alert("Please choose a creature to start your journey!");
      return;
    }
    // This will eventually save the user and their chosen creature to your database
    router.replace('/dashboard');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Join the Wilds</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Username" 
        placeholderTextColor="#888"
        value={username} 
        onChangeText={setUsername} 
      />

      <TextInput 
        style={styles.input} 
        placeholder="Student Email" 
        placeholderTextColor="#888"
        value={email} 
        onChangeText={setEmail} 
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        placeholderTextColor="#888"
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
      />

      <Text style={styles.subtitle}>Choose Your First Creature:</Text>
      
      <View style={styles.creatureContainer}>
        {['Creature A', 'Creature B', 'Creature C'].map((creature) => (
          <TouchableOpacity 
            key={creature}
            style={[
              styles.creatureBox, 
              selectedCreature === creature && styles.selectedBox
            ]}
            onPress={() => setSelectedCreature(creature)}
          >
            {/* You will replace these Texts with your hand-drawn images later */}
            <Text style={styles.creatureText}>{creature}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>Start My Journey</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1B3022', paddingVertical: 50 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#D4AF37', marginBottom: 20 },
  subtitle: { color: '#fff', fontSize: 18, marginBottom: 20, marginTop: 10 },
  input: { width: '85%', height: 55, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 20, marginBottom: 15 },
  creatureContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '90%', marginBottom: 30 },
  creatureBox: { width: 80, height: 80, backgroundColor: '#2D5A27', borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: 'transparent' },
  selectedBox: { borderColor: '#D4AF37' },
  creatureText: { color: '#fff', fontSize: 10, textAlign: 'center' },
  button: { backgroundColor: '#D4AF37', padding: 18, borderRadius: 10, width: '85%', alignItems: 'center' },
  buttonText: { color: '#1B3022', fontSize: 18, fontWeight: 'bold' }
});