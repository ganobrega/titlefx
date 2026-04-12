import { buildTitleDebugReport } from "./debug";
import { getState, hasDOM } from "./state";

export function createDebugMethod() {
  return function debug(overrideTitle?: string) {
    let title: string;
    if (overrideTitle !== undefined) {
      title = overrideTitle;
    } else if (hasDOM()) {
      title = document.title;
    } else {
      title = getState()?.lastTitle ?? "";
    }
    return buildTitleDebugReport(title);
  };
}
