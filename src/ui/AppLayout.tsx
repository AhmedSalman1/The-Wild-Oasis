import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import styled from 'styled-components';
import { useUser } from '../features/authentication/useUser';

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
  height: 100vh;
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: scroll;
`;

const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const DemoBanner = styled.div`
  padding: 1rem 1.8rem;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-yellow-100);
  color: var(--color-yellow-700);
  font-size: 1.4rem;
  font-weight: 500;
`;

function AppLayout() {
  const { user } = useUser();
  const isReadOnly = user?.app_metadata?.role !== 'admin';

  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />
      <Main>
        <Container>
          {isReadOnly && (
            <DemoBanner role="status">
              🔒 Demo Mode (Read-Only): Creating, editing, and deleting data are
              disabled for this demo account.
            </DemoBanner>
          )}
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
