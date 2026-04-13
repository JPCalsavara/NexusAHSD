import "@testing-library/jest-native/extend-expect";

jest.mock("expo-status-bar", () => ({
  StatusBar: () => null,
}));

jest.mock("react-native-paper/src/components/MaterialCommunityIcon", () => {
  return {
    __esModule: true,
    default: () => null,
  };
});
