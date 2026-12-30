import { Text, View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '@/components/AuthProvider';
import { Button } from 'react-native';

export default function SettingsScreen() {
  const { signOut } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Button
        title="Sign out"
        onPress={() => {
          signOut();
        }}
      />
      <Link href="/">
        <View style={styles.button}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </View>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});