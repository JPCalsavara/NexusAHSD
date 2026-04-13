import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import {
  ActivityIndicator,
  Divider,
  FAB,
  PaperProvider,
  Portal,
  Snackbar,
  Surface,
  Text,
} from "react-native-paper";

import { createTask, fetchTasks } from "./src/api/tasks";
import { DEFAULT_USER_ID } from "./src/config";
import { BujoHeader, type HeaderSection } from "./src/components/BujoHeader";
import { CreateTaskDialog } from "./src/components/CreateTaskDialog";
import { FocusPanel } from "./src/components/FocusPanel";
import { NotebookBackground } from "./src/components/NotebookBackground";
import { TaskCardItem } from "./src/components/TaskCardItem";
import { getBujoTheme, type ColorMode } from "./src/theme/bujoTheme";
import { mapTask } from "./src/utils/taskMappers.js";

type MappedTask = ReturnType<typeof mapTask>;

export default function App() {
  const [mode, setMode] = useState<ColorMode>("light");
  const [focusMode, setFocusMode] = useState<"25" | "50">("25");
  const [activeSection, setActiveSection] = useState<HeaderSection>("tarefas");
  const [tasks, setTasks] = useState<MappedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);
  const [createDialogVisible, setCreateDialogVisible] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      const data = await fetchTasks();
      setTasks(data.map(mapTask));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao carregar tarefas";
      setSnackbar(`Falha na API: ${message}`);
    }
  }, []);

  const initLoad = useCallback(async () => {
    setLoading(true);
    await loadTasks();
    setLoading(false);
  }, [loadTasks]);

  useEffect(() => {
    void initLoad();
  }, [initLoad]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  }, [loadTasks]);

  const onCreateTask = useCallback(async () => {
    const title = newTaskTitle.trim();
    if (!title) {
      setSnackbar("Digite um titulo para a tarefa.");
      return;
    }

    try {
      await createTask({
        userId: DEFAULT_USER_ID,
        title,
        estimatedPomodoros: 1,
        dueDate: null,
      });

      setCreateDialogVisible(false);
      setNewTaskTitle("");
      await loadTasks();
      setSnackbar("Tarefa criada com sucesso.");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao criar tarefa";
      setSnackbar(`Nao foi possivel criar: ${message}`);
    }
  }, [loadTasks, newTaskTitle]);

  const theme = useMemo(() => getBujoTheme(mode), [mode]);
  const isDark = mode === "dark";

  const progress = useMemo(() => {
    if (tasks.length === 0) {
      return 0;
    }

    const done = tasks.filter((task) => task.status === "done").length;
    return done / tasks.length;
  }, [tasks]);

  const accent =
    focusMode === "25" ? theme.colors.tertiary : theme.colors.primary;

  return (
    <PaperProvider
      theme={theme}
      settings={{
        icon: () => null,
      }}
    >
      <View
        style={[
          styles.screen,
          { backgroundColor: isDark ? "#0b0d10" : "#ffffff" },
        ]}
      >
        <NotebookBackground dotColor={isDark ? "#f5f7fa" : "#0d1117"} />

        <BujoHeader
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          mode={mode}
          onToggleMode={() =>
            setMode((current) => (current === "dark" ? "light" : "dark"))
          }
        />

        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text
              style={[
                styles.loadingText,
                isDark ? styles.loadingTextDark : null,
              ]}
            >
              Carregando tarefas...
            </Text>
          </View>
        ) : (
          <FlatList
            contentContainerStyle={styles.content}
            data={tasks}
            keyExtractor={(item) => item.id}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => void onRefresh()}
              />
            }
            ListHeaderComponent={
              <View>
                <FocusPanel
                  focusMode={focusMode}
                  onFocusModeChange={setFocusMode}
                  progress={progress}
                  accent={accent}
                  mode={mode}
                />

                <Text
                  variant="titleLarge"
                  style={[
                    styles.sectionTitle,
                    isDark ? styles.sectionTitleDark : null,
                  ]}
                >
                  Tarefas do dia no caderno
                </Text>

                <Surface
                  style={[
                    styles.quickAddBar,
                    isDark ? styles.quickAddBarDark : styles.quickAddBarLight,
                  ]}
                >
                  <Text
                    style={[
                      styles.quickAddText,
                      isDark ? styles.quickAddTextDark : null,
                    ]}
                  >
                    + Adicionar tarefa na lista atual
                  </Text>
                </Surface>
              </View>
            }
            ListEmptyComponent={
              <Surface
                style={[
                  styles.emptyCard,
                  isDark ? styles.emptyCardDark : styles.emptyCardLight,
                ]}
              >
                <View
                  style={[styles.noteLine, isDark ? styles.noteLineDark : null]}
                >
                  <Text
                    variant="titleMedium"
                    style={[styles.inkText, isDark ? styles.inkTextDark : null]}
                  >
                    Sem tarefas ainda.
                  </Text>
                  <Text
                    variant="bodySmall"
                    style={[styles.meta, isDark ? styles.metaDark : null]}
                  >
                    Toque em "Nova entrada" para criar sua primeira tarefa.
                  </Text>
                </View>
              </Surface>
            }
            renderItem={({ item }) => <TaskCardItem item={item} mode={mode} />}
            ItemSeparatorComponent={() => <Divider style={styles.divider} />}
          />
        )}

        <FAB
          icon="plus"
          label="Nova entrada"
          style={[styles.fab, isDark ? styles.fabDark : styles.fabLight]}
          onPress={() => setCreateDialogVisible(true)}
        />

        <Portal>
          <CreateTaskDialog
            visible={createDialogVisible}
            titleValue={newTaskTitle}
            onChangeTitle={setNewTaskTitle}
            onDismiss={() => setCreateDialogVisible(false)}
            onSave={() => void onCreateTask()}
          />
        </Portal>

        <Snackbar
          visible={Boolean(snackbar)}
          onDismiss={() => setSnackbar(null)}
          duration={3000}
        >
          {snackbar}
        </Snackbar>

        <StatusBar style={isDark ? "light" : "dark"} />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  // Dot grid rhythm used to keep text aligned with notebook spacing.
  gridLine: {
    lineHeight: 18,
  },
  screen: {
    flex: 1,
    backgroundColor: "#f6efdf",
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    paddingTop: 12,
  },
  loadingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  loadingText: {
    color: "#5f4630",
    lineHeight: 18,
  },
  loadingTextDark: {
    color: "#a8b2c2",
  },
  sectionTitle: {
    marginTop: 18,
    marginBottom: 10,
    color: "#3a2a1d",
    fontWeight: "700",
    textTransform: "capitalize",
    lineHeight: 36,
  },
  sectionTitleDark: {
    color: "#ecf1f7",
  },
  quickAddBar: {
    borderRadius: 10,
    paddingHorizontal: 14,
    minHeight: 38,
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
  },
  quickAddBarLight: {
    backgroundColor: "rgba(240, 243, 246, 0.92)",
    borderColor: "#d5dce4",
  },
  quickAddBarDark: {
    backgroundColor: "rgba(22, 27, 34, 0.92)",
    borderColor: "#2f3846",
  },
  quickAddText: {
    fontSize: 16,
    lineHeight: 18,
    color: "#3e4752",
  },
  quickAddTextDark: {
    color: "#95a1b3",
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 12,
  },
  emptyCardLight: {
    borderColor: "#d8dee6",
    backgroundColor: "rgba(255, 255, 255, 0.94)",
  },
  emptyCardDark: {
    borderColor: "#2f3948",
    backgroundColor: "rgba(21, 26, 34, 0.94)",
  },
  noteLine: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e1e6ec",
  },
  noteLineDark: {
    borderBottomColor: "#2f3948",
  },
  inkText: {
    color: "#1c222c",
    lineHeight: 18,
  },
  inkTextDark: {
    color: "#e8edf3",
  },
  meta: {
    marginTop: 4,
    color: "#55606d",
    textTransform: "capitalize",
    lineHeight: 18,
  },
  metaDark: {
    color: "#9ba8ba",
  },
  divider: {
    backgroundColor: "transparent",
    height: 10,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 18,
  },
  fabLight: {
    backgroundColor: "#f4bf67",
  },
  fabDark: {
    backgroundColor: "#7d5c35",
  },
});
