import { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Appbar, Button, Divider, Surface, Text } from "react-native-paper";

import type { ColorMode } from "../theme/bujoTheme";

export const HEADER_SECTIONS = [
  "planejamento",
  "tarefas",
  "cronograma",
  "pomodoro",
  "configuracoes",
] as const;

export type HeaderSection = (typeof HEADER_SECTIONS)[number];

type Props = {
  activeSection: HeaderSection;
  onSectionChange: (section: HeaderSection) => void;
  mode: ColorMode;
  onToggleMode: () => void;
};

type SidebarItem = {
  label: string;
  section: HeaderSection;
};

const QUICK_ITEMS: SidebarItem[] = [
  { label: "Todas", section: "tarefas" },
  { label: "Hoje", section: "planejamento" },
  { label: "Proximos 7 dias", section: "cronograma" },
  { label: "Resumo", section: "configuracoes" },
];

const LIST_ITEMS: SidebarItem[] = [
  { label: "Bem Vindo", section: "planejamento" },
  { label: "Pessoal", section: "tarefas" },
  { label: "Estudos", section: "cronograma" },
  { label: "Exercicios fisicos", section: "pomodoro" },
  { label: "Aniversarios", section: "configuracoes" },
];

export function BujoHeader({
  activeSection,
  onSectionChange,
  mode,
  onToggleMode,
}: Props) {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const isDark = mode === "dark";

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    [],
  );

  const closeSidebar = () => setSidebarVisible(false);

  return (
    <>
      <Surface
        style={[styles.topBar, isDark ? styles.topBarDark : styles.topBarLight]}
        elevation={1}
      >
        <Appbar.Header
          style={[
            styles.appbar,
            isDark ? styles.appbarDark : styles.appbarLight,
          ]}
        >
          <Button
            mode="contained-tonal"
            onPress={() => setSidebarVisible((current) => !current)}
            style={styles.menuButton}
            labelStyle={[
              styles.menuLabel,
              isDark ? styles.menuLabelDark : null,
            ]}
          >
            {"\u2261"}
          </Button>

          <Appbar.Content title="Smart BuJo" subtitle={todayLabel} />
        </Appbar.Header>
      </Surface>

      {sidebarVisible ? (
        <View style={styles.overlayWrap} pointerEvents="box-none">
          <Pressable style={styles.overlayBackdrop} onPress={closeSidebar} />

          <Surface
            style={[
              styles.sidebar,
              isDark ? styles.sidebarDark : styles.sidebarLight,
            ]}
            elevation={2}
          >
            <View style={styles.sidebarHeader}>
              <Text
                variant="titleLarge"
                style={[
                  styles.sidebarTitle,
                  isDark ? styles.sidebarTitleDark : null,
                ]}
              >
                Listas
              </Text>
              <Text
                variant="bodySmall"
                style={[
                  styles.sidebarSubtitle,
                  isDark ? styles.sidebarSubtitleDark : null,
                ]}
              >
                Navegacao rapida
              </Text>
            </View>

            <View style={styles.groupBlock}>
              {QUICK_ITEMS.map((item) => {
                const selected = activeSection === item.section;
                return (
                  <Button
                    key={item.label}
                    mode={selected ? "contained-tonal" : "text"}
                    style={styles.sidebarItem}
                    labelStyle={styles.sidebarItemLabel}
                    contentStyle={styles.sidebarItemContent}
                    onPress={() => {
                      onSectionChange(item.section);
                      closeSidebar();
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </View>

            <Divider style={styles.sidebarDivider} />

            <Text
              variant="labelLarge"
              style={[styles.groupTitle, isDark ? styles.groupTitleDark : null]}
            >
              Listas
            </Text>

            <View style={styles.groupBlock}>
              {LIST_ITEMS.map((item) => {
                const selected = activeSection === item.section;
                return (
                  <Button
                    key={item.label}
                    mode={selected ? "contained-tonal" : "text"}
                    style={styles.sidebarItem}
                    labelStyle={styles.sidebarItemLabel}
                    contentStyle={styles.sidebarItemContent}
                    onPress={() => {
                      onSectionChange(item.section);
                      closeSidebar();
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </View>

            <Divider style={styles.sidebarDivider} />

            <Text
              variant="labelLarge"
              style={[styles.groupTitle, isDark ? styles.groupTitleDark : null]}
            >
              Tema do caderno
            </Text>
            <Text
              variant="bodySmall"
              style={[
                styles.sidebarSubtitle,
                isDark ? styles.sidebarSubtitleDark : null,
              ]}
            >
              Toque para alternar dark e light mode.
            </Text>
            <Button
              mode="contained-tonal"
              style={styles.themeButton}
              labelStyle={styles.themeButtonLabel}
              contentStyle={styles.sidebarItemContent}
              onPress={onToggleMode}
            >
              {isDark ? "Modo Escuro" : "Modo Claro"}
            </Button>
          </Surface>
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  topBar: {
    backgroundColor: "transparent",
  },
  topBarLight: {
    backgroundColor: "rgba(245, 236, 220, 0.96)",
  },
  topBarDark: {
    backgroundColor: "rgba(18, 22, 28, 0.96)",
  },
  appbar: {
    elevation: 0,
  },
  appbarLight: {
    backgroundColor: "rgba(245, 236, 220, 0.96)",
  },
  appbarDark: {
    backgroundColor: "rgba(18, 22, 28, 0.96)",
  },
  menuButton: {
    minWidth: 52,
    minHeight: 42,
    justifyContent: "center",
    borderRadius: 12,
    marginRight: 6,
  },
  menuLabel: {
    fontSize: 26,
    lineHeight: 26,
  },
  menuLabelDark: {
    color: "#e6edf5",
  },
  overlayWrap: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 30,
    flexDirection: "row",
  },
  overlayBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  sidebar: {
    width: "72%",
    maxWidth: 320,
    height: "100%",
    paddingHorizontal: 12,
    paddingTop: 22,
    paddingBottom: 18,
  },
  sidebarLight: {
    backgroundColor: "#fffefc",
    borderRightWidth: 1,
    borderRightColor: "#d7dde5",
  },
  sidebarDark: {
    backgroundColor: "#171c23",
    borderRightWidth: 1,
    borderRightColor: "#2d3644",
  },
  sidebarHeader: {
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  sidebarTitle: {
    color: "#202833",
    fontWeight: "700",
  },
  sidebarTitleDark: {
    color: "#edf2f8",
  },
  sidebarSubtitle: {
    color: "#647080",
    marginTop: 4,
  },
  sidebarSubtitleDark: {
    color: "#95a2b3",
  },
  groupTitle: {
    marginTop: 10,
    marginBottom: 8,
    color: "#647080",
    paddingHorizontal: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  groupTitleDark: {
    color: "#95a2b3",
  },
  groupBlock: {
    gap: 4,
  },
  sidebarItem: {
    borderRadius: 10,
  },
  sidebarItemContent: {
    justifyContent: "flex-start",
    minHeight: 40,
  },
  sidebarItemLabel: {
    fontSize: 15,
    textTransform: "none",
  },
  sidebarDivider: {
    marginTop: 8,
    marginBottom: 8,
  },
  themeButton: {
    marginTop: 10,
    borderRadius: 10,
  },
  themeButtonLabel: {
    fontSize: 14,
    textTransform: "none",
  },
});
