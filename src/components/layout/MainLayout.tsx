import { Outlet } from 'react-router-dom'
import SideBar from '../ui/SideBar'
import Header from '../ui/Header'
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { useSnapshot } from 'valtio';
import { configStore } from '../../store/configStore';

const LayoutWrapper = styled.div`
  display: flex;
  height: 100vh;
  background: #f4f6f9;
  width: 100%;
`;

const Content = styled.main<{ collapsed: boolean }>`
  margin-left: ${({ collapsed }) => (collapsed ? "80px" : "256px")};
  margin-top: 64px;
  padding: 24px;
  flex: 1;
  transition: margin-left 0.3s ease;
  background: #f4f6f9;
`;

const MainLayout = () => {
  const { app } = useSnapshot(configStore)
  const [collapsed, setCollapsed] = useState<boolean>(false);
  useEffect(() => {
    setCollapsed(app.sidebarCollapsed);
  }, [app.sidebarCollapsed]);

  const toggleSidebar = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);

  
    configStore.app.sidebarCollapsed = newCollapsed;

    try {

      const raw = localStorage.getItem('editor_json');
      const currentConfig = raw ? JSON.parse(raw) : {};


      const updatedConfig = {
        ...currentConfig,
        app: {
          ...currentConfig.app,
          sidebarCollapsed: newCollapsed,
        },
      };

 
      localStorage.setItem('editor_json', JSON.stringify(updatedConfig));

      console.log("Sidebar state synced to localStorage");
    } catch (err) {
      console.error("Failed to sync sidebar", err);
    }
  };
  return (
    <LayoutWrapper>
      <SideBar collapsed={collapsed} />
      <Header collapsed={collapsed} setCollapsed={toggleSidebar} />
      <Content collapsed={collapsed}>
        <Outlet /> {/* Render Dashboard / Editor / SearchData */}
      </Content>

    </LayoutWrapper>
  )
}

export default MainLayout