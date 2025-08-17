import { defaultConfig } from "@tamagui/config/v4";
import { createTamagui } from "tamagui";
import { appColors } from "./src/platform/theme";

const tamaguiConfig = createTamagui({
  ...defaultConfig,
  shorthands: {},
  settings: {
    ...(defaultConfig as any).settings,
    allowedStyleValues: true,
    onlyAllowShorthands: false,
  },
  themes: {
    light: appColors.light,
    dark: appColors.dark,
  },
});

export default tamaguiConfig;

export type Conf = typeof tamaguiConfig;

declare module "tamagui" {
  interface TamaguiCustomConfig extends Conf {}
}
