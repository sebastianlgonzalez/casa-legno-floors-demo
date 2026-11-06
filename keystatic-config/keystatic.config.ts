import { config, } from '@keystatic/core';

import {about} from "./pages/about";
import { products } from './pages/products';
import { tradingProgram } from './pages/trading-program';
export default config({
  storage: {
    kind: 'local',
  },
  singletons: {
    about,
    products,
    tradingProgram
  }
});
