import { useMemo } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";

type Props = {
  dotColor: string;
};

export function NotebookBackground({ dotColor }: Props) {
  const { width, height } = useWindowDimensions();

  const dotCount = useMemo(() => {
    const columns = Math.max(12, Math.floor(width / 18));
    const rows = Math.max(22, Math.floor(height / 18));
    return columns * rows;
  }, [width, height]);

  return (
    <View style={styles.dotLayer} pointerEvents="none">
      {Array.from({ length: dotCount }).map((_, index) => (
        <View key={index} style={[styles.dot, { backgroundColor: dotColor }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  dotLayer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
    flexWrap: "wrap",
    alignContent: "flex-start",
    paddingHorizontal: 6,
    paddingTop: 6,
    opacity: 0.32,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    margin: 7,
  },
});
