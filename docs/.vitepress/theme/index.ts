import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import OutputExplorer from './components/OutputExplorer.vue';
import VersionBanner from './components/VersionBanner.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(VersionBanner),
    });
  },
  enhanceApp({ app }) {
    app.component('OutputExplorer', OutputExplorer);
  },
};
