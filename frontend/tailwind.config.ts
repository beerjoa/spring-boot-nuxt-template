import daisyui from "daisyui";
import type { Config } from "tailwindcss";

export default <Partial<Config>>{
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark", "cupcake"], // You can add more themes here
  },
};
