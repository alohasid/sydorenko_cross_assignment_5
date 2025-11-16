// src/components/ServiceCard.tsx
import { View, Text, StyleSheet, Image, TouchableOpacity, Platform } from 'react-native';
import { COLORS } from '../constants/colors';

type Props = {
  title: string;
  price: string;
  imageUrl: string;
  onPress: () => void;
};

export default function ServiceCard({ title, price, imageUrl, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6 },
      android: { elevation: 4 },
    }),
  },
  image: { width: '100%', height: 140 },
  info: { padding: 12 },
  title: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, color: COLORS.primary, marginTop: 4 },
});