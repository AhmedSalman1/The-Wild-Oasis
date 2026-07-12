import styled from 'styled-components';
import { ReactNode, useEffect } from 'react';
import { useUser } from '../features/authentication/useUser';
import Spinner from './Spinner';
import { useNavigate } from 'react-router-dom';

const FullPageSpinner = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`;

function ProtectedRoute({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  // TODO: 1. Load the authenticated user from the server
  const { isLoading, isAuthenticated } = useUser();

  // TODO: 2. If the user is not authenticated, redirect to the login page
  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate('/login');
  }, [isAuthenticated, isLoading, navigate]);

  // TODO: 3. While loading, show a loading spinner
  if (isLoading)
    return (
      <FullPageSpinner>
        <Spinner />
      </FullPageSpinner>
    );

  // TODO: 4. If the user is authenticated, render the children(app)
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
