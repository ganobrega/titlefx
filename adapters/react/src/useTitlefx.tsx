import { useEffect } from "react";
import {
  titlefx,
  type TitlePresetName,
  type TitlePresetOptionsMap,
} from "titlefx";

export function useTitlefx<TName extends TitlePresetName>(
  name: TName,
  options?: TitlePresetOptionsMap[TName],
) {
  useEffect(() => {
    if (options === undefined) {
      titlefx.preset(name);
    } else {
      titlefx.preset(name, options);
    }
    return () => titlefx.dispose();
  }, [name, options]);
}
