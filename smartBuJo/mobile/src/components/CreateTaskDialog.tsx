import { Button, Dialog, TextInput } from "react-native-paper";

type Props = {
  visible: boolean;
  titleValue: string;
  onChangeTitle: (value: string) => void;
  onDismiss: () => void;
  onSave: () => void;
};

export function CreateTaskDialog({
  visible,
  titleValue,
  onChangeTitle,
  onDismiss,
  onSave,
}: Props) {
  return (
    <Dialog visible={visible} onDismiss={onDismiss}>
      <Dialog.Title>Nova tarefa</Dialog.Title>
      <Dialog.Content>
        <TextInput
          mode="outlined"
          label="Titulo"
          value={titleValue}
          onChangeText={onChangeTitle}
          placeholder="Ex.: Revisar rotina da manha"
          testID="create-task-input"
        />
      </Dialog.Content>
      <Dialog.Actions>
        <Button onPress={onDismiss}>Cancelar</Button>
        <Button onPress={onSave}>Salvar</Button>
      </Dialog.Actions>
    </Dialog>
  );
}
