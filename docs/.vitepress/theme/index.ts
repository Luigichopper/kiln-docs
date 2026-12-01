import DefaultTheme from 'vitepress/theme';
import OutputExplorer from './components/OutputExplorer.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('OutputExplorer', OutputExplorer);
  },
};
