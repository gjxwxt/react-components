import 'antd/dist/reset.css';
import '@cvicse/style-base';
import '../src/styles/global.css';

const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
