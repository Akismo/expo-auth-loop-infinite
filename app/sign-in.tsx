import { Button, Text, View, StyleSheet } from 'react-native';
import { useAuth } from '@/components/AuthProvider';
import { router } from 'expo-router';

export default function SignInScreen() {
  const { signIn } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      <Button
        title="Sign in"
        onPress={() => {
          signIn();
          router.replace('/');
        }}
      />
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
});