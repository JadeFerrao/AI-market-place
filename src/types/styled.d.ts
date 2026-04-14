import 'styled-components';
import { ThemeType } from '@/styles/GlobalStyles';

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}
