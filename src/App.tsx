import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import Layout from './components/Layout';
import Home from './pages/Home';
import Documentation from './pages/Documentation';
import QuickStart from './pages/QuickStart';
import Origin from './pages/Origin';
import JoinUs from './pages/JoinUs';
import './styles/global.css';

const customTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#00d4ff',
    colorBgBase: '#000000',
    colorTextBase: '#ffffff',
    colorBorder: '#1a1a1a',
    borderRadius: 8,
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  },
  components: {
    Button: {
      primaryShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
    },
    Menu: {
      darkItemBg: 'transparent',
      darkItemSelectedBg: 'rgba(0, 212, 255, 0.1)',
    },
  },
};

function App() {
  return (
    <ConfigProvider theme={customTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="quick-start" element={<QuickStart />} />
            <Route path="docs" element={<Documentation />} />
            <Route path="origin" element={<Origin />} />
            <Route path="join-us" element={<JoinUs />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
