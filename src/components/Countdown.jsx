import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import {
  fadeIn,
  PopupOverlay,
  PopupContent,
  LaunchText,
  CountdownContainer,
  CountdownBox,
  TimeValue,
  TimeLabel,
  LaunchNotice,
  CloseButton
} from '../styles/CountdownStyles';

const Separator = styled.span`
  font-size: 3rem;
  color: #ffffff;
  font-weight: 700;
  line-height: 1;
  margin: 0 0.5rem;
  align-self: flex-end;
  padding-bottom: 0.5rem;
  font-family: 'Arial Black', sans-serif;
`;

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalHours: 0
  });
  const [showPopup, setShowPopup] = useState(true);
  const [isNearLaunch, setIsNearLaunch] = useState(false);

  useEffect(() => {
    // Set launch date: September 1, 12:00 PM
    const launchDate = new Date();
    launchDate.setMonth(8); // September (0-indexed)
    launchDate.setDate(1);
    launchDate.setHours(12, 0, 0, 0);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      // Time calculations
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      const totalHours = (days * 24) + hours;

      // Enable notification button when within 24 hours of launch
      setIsNearLaunch(totalHours <= 24);

      setTimeLeft({ days, hours, minutes, seconds, totalHours });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  if (!showPopup) return null;

  return (
    <PopupOverlay>
      <PopupContent>
        <LaunchText>INAI Verse Model Launching</LaunchText>

        {/* Days display */}
        <div style={{
          textAlign: 'center',
          margin: '0 0 2rem 0',
          padding: '1.5rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{
            fontSize: '5rem',
            fontWeight: '700',
            color: '#fff',
            lineHeight: '1',
            marginBottom: '0.5rem',
            fontFamily: '"Arial Black", sans-serif',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
          }}>
            {formatTime(timeLeft.days)}
          </div>
          <div style={{
            fontSize: '1.2rem',
            color: 'rgba(255, 255, 255, 0.8)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            fontWeight: '500'
          }}>
            Days
          </div>
        </div>

        {/* Hours, Minutes, Seconds */}
        <CountdownContainer>
          <CountdownBox>
            <TimeValue>{formatTime(timeLeft.hours)}</TimeValue>
            <TimeLabel>Hours</TimeLabel>
          </CountdownBox>
          <CountdownBox>
            <TimeValue>{formatTime(timeLeft.minutes)}</TimeValue>
            <TimeLabel>Minutes</TimeLabel>
          </CountdownBox>
          <CountdownBox>
            <TimeValue>{formatTime(timeLeft.seconds)}</TimeValue>
            <TimeLabel>Seconds</TimeLabel>
          </CountdownBox>
        </CountdownContainer>
        <LaunchNotice>
          {isNearLaunch
            ? "The wait is almost over!"
            : "Get ready for something amazing!"
          }
        </LaunchNotice>
      </PopupContent>
    </PopupOverlay>
  );
};

export default Countdown;