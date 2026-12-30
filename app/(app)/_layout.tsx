import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { useAuth } from '@/components/AuthProvider';
import { router } from 'expo-router';
import { Slot } from 'expo-router';

export default function ProtectedLayout() {
  const { session, isLoading } = useAuth();

  // FIX: Only redirect after loading completes.
  // Checking !isLoading prevents redirecting during the initial auth state load.
  // Without this check, session=null (initial state) triggers a redirect to /sign-in,
  // which unmounts/remounts the layout, resetting isLoading=true and session=null,
  // causing an infinite redirect loop.
  useEffect(() => {
    if (!isLoading && !session) {
      router.replace('/sign-in');
    }
  }, [session, isLoading]);

  return (
    <View style={{ flex: 1 }}>
      <Text>Authenticated App</Text>
      <Slot />
    </View>
  );
}