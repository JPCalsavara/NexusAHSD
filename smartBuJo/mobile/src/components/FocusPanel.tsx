import { StyleSheet, View } from "react-native";
import {
  ProgressBar,
  SegmentedButtons,
  Surface,
  Text,
} from "react-native-paper";

import type { ColorMode } from "../theme/bujoTheme";

type Props = {
  focusMode: "25" | "50";
  onFocusModeChange: (value: "25" | "50") => void;
  progress: number;
  accent: string;
  mode: ColorMode;
};

export function FocusPanel({
  focusMode,
  onFocusModeChange,
  progress,
  accent,
  mode,
}: Props) {
  const isDark = mode === "dark";

  return (
    <Surface
      style={[
        styles.focusCard,
        isDark ? styles.focusCardDark : styles.focusCardLight,
      ]}
    >
      <View style={styles.focusTitleBlock}>
        <Text
          variant="titleLarge"
          style={[styles.noteHeading, isDark ? styles.noteHeadingDark : null]}
        >
          Modo foco
        </Text>
        <Text
          variant="bodySmall"
          style={[
            styles.noteSubheading,
            isDark ? styles.noteSubheadingDark : null,
          ]}
        >
          pomodoro pronto para iniciar
        </Text>
      </View>

      <View style={styles.focusContent}>
        <Text
          variant="titleMedium"
          style={[styles.inkText, isDark ? styles.inkTextDark : null]}
        >
          Bloco atual: {focusMode} minutos
        </Text>

        <SegmentedButtons
          value={focusMode}
          onValueChange={(value) => onFocusModeChange(value as "25" | "50")}
          buttons={[
            { value: "25", label: "25 min" },
            { value: "50", label: "50 min" },
          ]}
          style={styles.segment}
        />

        <ProgressBar
          progress={progress}
          color={accent}
          style={styles.progress}
        />
        <Text
          variant="bodySmall"
          style={[styles.helper, isDark ? styles.helperDark : null]}
        >
          {Math.round(progress * 100)}% das tarefas concluídas hoje.
        </Text>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  focusCard: {
    borderRadius: 16,
    borderWidth: 1,
  },
  focusCardLight: {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "#d7dde5",
  },
  focusCardDark: {
    backgroundColor: "rgba(21, 26, 34, 0.94)",
    borderColor: "#2d3643",
  },
  focusTitleBlock: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  focusContent: {
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  noteHeading: {
    color: "#2f2318",
    fontWeight: "700",
    textTransform: "capitalize",
    lineHeight: 36,
  },
  noteHeadingDark: {
    color: "#ecf1f7",
  },
  noteSubheading: {
    color: "#6f5a45",
    textTransform: "lowercase",
    lineHeight: 18,
  },
  noteSubheadingDark: {
    color: "#9facbf",
  },
  segment: {
    marginTop: 12,
    marginBottom: 10,
  },
  progress: {
    marginTop: 4,
    height: 8,
    borderRadius: 8,
  },
  helper: {
    marginTop: 6,
    color: "#5f4630",
    lineHeight: 18,
  },
  helperDark: {
    color: "#96a4b8",
  },
  inkText: {
    color: "#2f2318",
    lineHeight: 18,
  },
  inkTextDark: {
    color: "#ecf1f7",
  },
});
