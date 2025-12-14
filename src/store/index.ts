import { createStore } from "vuex";
import { game } from "./modules/game";

export const store = createStore({
  modules: { game },
});