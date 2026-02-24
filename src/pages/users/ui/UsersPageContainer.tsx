import styled from 'styled-components';

export const UsersPageContainer = styled.div`
  height: 100vh;
  padding: 24px;
  background: white;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const UsersListArea = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding-right: 8px;

  scrollbar-width: thin;
  scrollbar-color: #27618F transparent;

  &::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #27618F;
    border-radius: 8px;
    border: 2px solid transparent;
    background-clip: padding-box;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #215279;
  }
`;

export const ActionsBar = styled.div`
  flex: 0 0 auto;
  padding-top: 8px;
`;
