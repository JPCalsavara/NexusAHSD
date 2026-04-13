import { Platform, StyleSheet, View } from "react-native";
import { Surface, Text } from "react-native-paper";

import type { ColorMode } from "../theme/bujoTheme";
import type { UiTask } from "../utils/taskMappers.js";

type Props = {
  item: UiTask;
  mode: ColorMode;
};

export function TaskCardItem({ item, mode }: Props) {
  const isDark = mode === "dark";

  return (
    <Surface
      style={[
        styles.taskCard,
        isDark ? styles.taskCardDark : styles.taskCardLight,
      ]}
    >
      <View style={[styles.taskRow, isDark ? styles.taskRowDark : null]}>
        <View
          style={[
            styles.symbolBox,
            isDark ? styles.symbolBoxDark : styles.symbolBoxLight,
          ]}
        >
          <Text
            variant="labelLarge"
            style={[styles.symbol, isDark ? styles.symbolDark : null]}
          >
            {item.symbol}
          </Text>
        </View>
        <Text
          variant="titleMedium"
          style={[styles.inkText, isDark ? styles.inkTextDark : null]}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text
          style={[styles.statusText, isDark ? styles.statusTextDark : null]}
        >
          {item.status}
        </Text>
      </View>
    </Surface>
  );
}

const GRID_LINE = 18;
const HAND_FONT = Platform.select({
  ios: "Noteworthy",
  android: "serif",
  default: "serif",
});

const styles = StyleSheet.create({
  taskCard: {
    borderRadius: 10,
  },
  taskCardLight: {
    borderWidth: 0,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },
  taskCardDark: {
    borderWidth: 0,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    minHeight: GRID_LINE * 2,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(20, 24, 31, 0.16)",
  },
  taskRowDark: {
    backgroundColor: "transparent",
    borderBottomColor: "rgba(245, 247, 250, 0.2)",
  },
  symbolBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  symbolBoxLight: {
    borderColor: "#151b24",
    backgroundColor: "transparent",
  },
  symbolBoxDark: {
    borderColor: "#f0f3f8",
    backgroundColor: "transparent",
  },
  symbol: {
    color: "#161b23",
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 0.6,
    lineHeight: GRID_LINE,
  },
  symbolDark: {
    color: "#e4e9f0",
  },
  inkText: {
    flex: 1,
    color: "#10151d",
    lineHeight: GRID_LINE,
    fontSize: 19,
    fontFamily: HAND_FONT,
    fontStyle: "italic",
  },
  inkTextDark: {
    color: "#f2f4f8",
  },
  statusText: {
    fontSize: 11,
    textTransform: "uppercase",
    color: "#2f3843",
    letterSpacing: 0.5,
    fontFamily: HAND_FONT,
  },
  statusTextDark: {
    color: "#97a3b4",
  },
});
