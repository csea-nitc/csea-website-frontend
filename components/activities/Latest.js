import { useEffect, useRef } from 'react';
import styles from './Latest.module.css';

let isDragging = false;
let prevX = 0;

export default function Latest({ className, spacerClassName, children, passRef }) {
  const slider = useRef();

  useEffect(() => {
    const sliderElement = slider.current;
    if (!sliderElement) return;

    // Mouse events
    const handleMouseDown = (e) => {
      isDragging = true;
      prevX = e.pageX;
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const x = e.pageX - prevX;
      sliderElement.scrollLeft -= x;
      prevX = e.pageX;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    // Touch events
    const handleTouchStart = (e) => {
      isDragging = true;
      prevX = e.touches[0].pageX;
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      const x = e.touches[0].pageX - prevX;
      sliderElement.scrollLeft -= x;
      prevX = e.touches[0].pageX;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    const handleScroll = (e) => {
      if (e.deltaX !== 0) {
        e.preventDefault();
        sliderElement.scrollLeft += e.deltaX;
      }
    };

    // Attach event listeners
    sliderElement.addEventListener('wheel', handleScroll);
    sliderElement.addEventListener('mousedown', handleMouseDown);
    sliderElement.addEventListener('touchstart', handleTouchStart);
    window?.addEventListener('mousemove', handleMouseMove);
    window?.addEventListener('mouseup', handleMouseUp);
    window?.addEventListener('touchmove', handleTouchMove);
    window?.addEventListener('touchend', handleTouchEnd);

    return () => {
      sliderElement.removeEventListener('wheel', handleScroll);
      sliderElement.removeEventListener('mousedown', handleMouseDown);
      sliderElement.removeEventListener('touchstart', handleTouchStart);
      window?.removeEventListener('mousemove', handleMouseMove);
      window?.removeEventListener('mouseup', handleMouseUp);
      window?.removeEventListener('touchmove', handleTouchMove);
      window?.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div className={`${styles['slider']} ${className}`} ref={slider}>
      <div className="min-w-full w-max grid grid-cols-3 grid-flow-row">
        {children}
      </div>
    </div>
  );
}
