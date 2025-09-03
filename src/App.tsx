import React from 'react';
import logo from './logo.svg';
import './App.css';
import Header from './components/Layout/Header/Header';
import Footer from './components/Layout/Footer/Footer';
import SideMenu from './components/Layout/SideMenu/SideMenu';
import { Box } from '@mui/material';

import { Outlet } from 'react-router-dom';

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Header toggleMenu={toggleMenu} />
      
      <Box sx={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        {/* サイドメニュー */}
        <SideMenu open={menuOpen} handleClose={toggleMenu} />

        {/* メインコンテンツ */}
        <Box sx={{ flexGrow: 1, padding: 2 }}>
          shop app text
          <Outlet />
        </Box>
      </Box>
      
      <Box sx={{ flexShrink: 0 }}>
        <Footer />
      </Box>
    </Box>
  );
}

export default App;
