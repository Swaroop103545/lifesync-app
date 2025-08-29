import React, { useRef, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from '../themes/ThemeContext';

const ProfileSettingsScreen = ({
  isLoggedIn,
}: {
  isLoggedIn: React.Dispatch<boolean> | boolean;
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Animate scroll content fade-in
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const { theme, isDark, toggleTheme } = useContext(ThemeContext);
  const [notifications, setNotifications] = React.useState(true);

  return (
    <Animated.ScrollView
      style={[
        styles.container,
        { opacity: fadeAnim, backgroundColor: theme.background },
      ]}
      contentContainerStyle={{
        paddingBottom: 40,
        paddingTop: 20,
        paddingHorizontal: 16,
      }}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Info */}
      <View style={styles.section}>
        <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/120' }}
            style={[styles.avatar, { borderColor: theme.primary }]}
          />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={[styles.name, { color: theme.text }]}>
              Swaroop Prataparao
            </Text>
            <Text style={[styles.email, { color: theme.secondaryText }]}>
              swaroop@example.com
            </Text>
          </View>
          <TouchableOpacity>
            <Ionicons name='create-outline' size={22} color={theme.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Preferences */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Preferences
      </Text>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Dark Theme</Text>
          <TouchableOpacity
            onPress={toggleTheme}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <Ionicons
              name={isDark ? 'moon' : 'sunny'}
              size={22}
              color={isDark ? theme.warning : theme.primary}
              style={{ marginRight: 8 }}
            />
            <Switch value={isDark} onValueChange={toggleTheme} />
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>
            Notifications
          </Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: theme.muted, true: theme.primary }}
            thumbColor={notifications ? theme.card : theme.card}
          />
        </View>

        <TouchableOpacity style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Language</Text>
          <View style={styles.rowEnd}>
            <Text style={[styles.value, { color: theme.secondaryText }]}>
              English
            </Text>
            <Ionicons
              name='chevron-forward'
              size={20}
              color={theme.secondaryText}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* Data & Backup */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Data</Text>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <TouchableOpacity style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Sync Now</Text>
          <Ionicons name='sync' size={22} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Backup</Text>
          <Ionicons name='cloud-upload' size={22} color={theme.primary} />
        </TouchableOpacity>
      </View>

      {/* Security */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Security</Text>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <TouchableOpacity style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>PIN</Text>
          <Ionicons name='key' size={22} color={theme.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Biometrics</Text>
          <Ionicons name='finger-print' size={22} color={theme.primary} />
        </TouchableOpacity>
      </View>

      {/* Subscription */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Subscription
      </Text>
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>Plan</Text>
          <View style={styles.rowEnd}>
            <Text
              style={[styles.value, { fontWeight: '700', color: theme.text }]}
            >
              Free
            </Text>
            <Ionicons
              name='chevron-forward'
              size={20}
              color={theme.secondaryText}
            />
          </View>
        </View>
        <TouchableOpacity style={[styles.button, { marginTop: 12 }]}>
          <Text style={styles.buttonText}>Upgrade to Premium</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => isLoggedIn(false)}
          style={[styles.button, { marginTop: 12 }]}
        >
          <Text style={styles.buttonText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </Animated.ScrollView>
  );
};

export default ProfileSettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  section: { marginBottom: 16 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 8,
  },
  card: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 16,
    elevation: 3,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
    elevation: 3,
  },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 2 },
  name: { fontSize: 18, fontWeight: '700' },
  email: { fontSize: 14, marginTop: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
  },
  rowEnd: { flexDirection: 'row', alignItems: 'center' },
  label: { fontSize: 14 },
  value: { fontSize: 14, marginRight: 6 },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
