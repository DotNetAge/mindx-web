import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button, Drawer } from 'antd';
import { Icon } from '@iconify/react';
import './Layout.css';

const navItems = [
  { path: '/', label: '首页', icon: 'solar:home-bold' },
  { path: '/quick-start', label: '快速开始', icon: 'solar:rocket-bold' },
  { path: '/docs', label: '文档', icon: 'solar:document-text-bold' },
  { path: '/origin', label: '起源', icon: 'solar:history-bold' },
  { path: '/join-us', label: '加入我们', icon: 'solar:users-group-rounded-bold' },
];

export default function Layout() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="layout">
      <div className="noise-overlay" />
      
      <motion.header
        className={`header ${scrolled ? 'header-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="header-content">
          <Link to="/" className="logo">
            <motion.div
              className="logo-icon"
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <svg viewBox="0 0 40 40" fill="none">
                <circle cx="20" cy="20" r="18" stroke="url(#logoGradient)" strokeWidth="2" />
                <path d="M12 20C12 15.5817 15.5817 12 20 12C24.4183 12 28 15.5817 28 20" stroke="url(#logoGradient)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="20" cy="20" r="4" fill="url(#logoGradient)" />
                <defs>
                  <linearGradient id="logoGradient" x1="0" y1="0" x2="40" y2="40">
                    <stop stopColor="#00d4ff" />
                    <stop offset="1" stopColor="#00ff88" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            <span className="logo-text gradient-text">MindX</span>
          </Link>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                <Icon icon={item.icon} width={16} />
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    className="nav-indicator"
                    layoutId="navIndicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              type="primary"
              icon={<Icon icon="solar:rocket-bold" width={16} />}
              className="get-started-btn"
              href="/quick-start"
            >
              开始使用
            </Button>
            <Button
              type="text"
              icon={<Icon icon="mdi:github" width={20} />}
              className="github-btn"
              href="https://github.com/DotNetAge/mindx"
              target="_blank"
            />
            <Button
              type="text"
              icon={<Icon icon="solar:hamburger-menu-bold" width={20} />}
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
            />
          </div>
        </div>
      </motion.header>

      <Drawer
        placement="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="mobile-drawer"
        closeIcon={<Icon icon="solar:close-circle-bold" width={24} style={{ color: '#00d4ff' }} />}
        width={280}
      >
        <div className="mobile-nav">
          {navItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={item.path}
                className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon icon={item.icon} width={18} />
                {item.label}
              </Link>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: navItems.length * 0.1 }}
          >
            <Button
              type="primary"
              icon={<Icon icon="solar:rocket-bold" width={16} />}
              block
              size="large"
              className="mobile-get-started"
              href="/quick-start"
            >
              开始使用
            </Button>
          </motion.div>
        </div>
      </Drawer>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg viewBox="0 0 40 40" fill="none" width="32" height="32">
                  <circle cx="20" cy="20" r="18" stroke="url(#footerGradient)" strokeWidth="2" />
                  <circle cx="20" cy="20" r="4" fill="url(#footerGradient)" />
                  <defs>
                    <linearGradient id="footerGradient" x1="0" y1="0" x2="40" y2="40">
                      <stop stopColor="#00d4ff" />
                      <stop offset="1" stopColor="#00ff88" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="gradient-text">MindX</span>
              </div>
              <p className="footer-desc">
                自进化的 AI 数字孪生，采用仿生大脑架构，保护隐私，高效智能。
              </p>
            </div>
            
            <div className="footer-links">
              <h4>产品</h4>
              <Link to="/quick-start">快速开始</Link>
              <Link to="/docs">文档</Link>
              <Link to="/origin">起源</Link>
            </div>
            
            <div className="footer-links">
              <h4>社区</h4>
              <Link to="/join-us">加入我们</Link>
              <a href="https://github.com/DotNetAge/mindx" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://gitee.com/ray_liang/mindx" target="_blank" rel="noopener noreferrer">Gitee</a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 - 2026 Raya Info Co.,Ltd. All rights reserved.</p>
            <p className="footer-tagline">构建自主可控，完全开源的智能助手</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
