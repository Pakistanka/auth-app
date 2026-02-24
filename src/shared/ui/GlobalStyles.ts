import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  .ant-btn-primary {
    background-color: #27618F;
    border-color: #27618F;
    color: #ffffff;
  }

  .ant-btn-primary:hover,
  .ant-btn-primary:focus {
    background-color: #215279; /* darker hover */
    border-color: #215279;
    color: #ffffff;
  }

  .ant-btn-primary:active {
    background-color: #1b425f;
    border-color: #1b425f;
    color: #ffffff;
  }
 
  .ant-form-vertical .ant-form-item {
    margin-bottom: 8px;
  }
`;

