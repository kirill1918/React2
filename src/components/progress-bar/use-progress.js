import { useState, useEffect } from "react";

const getNewValue = () => {
  const currentScroll = window.scrollY || document.documentElement.scrollTop;
  const totalScroll = document.documentElement.scrollHeight;
  const visibleScroll = document.documentElement.clientHeight;

  const maxScroll = totalScroll - visibleScroll;

  if (maxScroll <= 0) return 0;

  return (currentScroll / maxScroll) * 100;
};

export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const newValue = getNewValue();
      setProgress(newValue);
    };

    window.addEventListener("scroll", handleScroll);
    
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return progress;

}