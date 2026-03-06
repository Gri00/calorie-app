import { BlurView } from "expo-blur";
import { StyleSheet } from "react-native";

export default function GlassCard({ children }: any) {
  return (
    <BlurView intensity={60} tint="light" style={styles.card}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 20,
    marginVertical: 10,
    overflow: "hidden",
  },
});
