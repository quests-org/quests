import { base } from "@/electron-main/rpc/base";
import { getAppStateStore } from "@/electron-main/stores/app-state";

const dismissInstrumentCard = base.handler(() => {
  getAppStateStore().set("isInstrumentCardDismissed", true);
});

const get = base.handler(() => {
  const appStateStore = getAppStateStore();
  return {
    hasCompletedProviderSetup: appStateStore.get("hasCompletedProviderSetup"),
    isInstrumentCardDismissed: appStateStore.get("isInstrumentCardDismissed"),
  };
});

export const appState = {
  dismissInstrumentCard,
  get,
};
