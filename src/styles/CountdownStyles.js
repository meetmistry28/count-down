import styled, { keyframes } from 'styled-components';
import backgroundImage from '../assets/InaiCount.jpg';

export const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`;

export const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url(${backgroundImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: ${fadeIn} 0.3s ease-out;
  overflow: hidden;
  transition: all 0.5s ease-out;
  
  ${props => props.$complete ? `
    opacity: 0;
    visibility: hidden;
    transform: scale(1.1);
  ` : ''}
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.7);
    z-index: 1;
    transition: all 0.5s ease-out;
    ${props => props.$complete ? 'background: rgba(0, 0, 0, 0.9);' : ''}
  }
`;

export const PopupContent = styled.div`
  text-align: center;
  max-width: 600px;
  width: 90%;
  color: white;
  position: relative;
  z-index: 2;
  padding: 3rem 2rem;
  border-radius: 20px;
  background: rgb(165 165 165 / 8%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

export const LaunchText = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 1.5rem;
  color: #ffffff;
  font-weight: 400;
  letter-spacing: 1px;
  text-transform: none;
  font-family: 'Arial', sans-serif;
`;

export const CountdownContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 1rem;
  margin: 2rem 0 3rem;
  flex-wrap: wrap;
`;

export const CountdownBox = styled.div`
  background: rgba(0, 0, 0, 0.3);
  padding: 1.5rem 1rem;
  border-radius: 10px;
  min-width: 90px;
  border: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  &:hover {
    transform: translateY(-3px);
    background: rgba(0, 0, 0, 0.4);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }
`;

export const TimeValue = styled.div`
  font-size: 3.2rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1;
  margin-bottom: 0.25rem;
  font-family: 'Arial Black', sans-serif;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const TimeLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 500;
`;

export const LaunchNotice = styled.p`
  font-size: 1.1rem;
  margin: 0 0 2rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 400;
  letter-spacing: 0.5px;
  font-family: 'Arial', sans-serif;
`;

export const CloseButton = styled.button`
  background: #ff6b6b;
  color: white;
  border: none;
  padding: 1rem 3rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  margin-top: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  text-transform: uppercase;
  letter-spacing: 1px;
  
  &:hover {
    background: #ff5252;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
  }
  
  &:active {
    transform: translateY(0);
  }
`;






// rgba(255, 255, 255, 0.05)