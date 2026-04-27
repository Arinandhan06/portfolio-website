import React, { useEffect, useRef, useState } from 'react';

const frameCount = 240;

export const BackgroundFrames: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        // Zero pad the frame number (e.g., 001, 002... 192)
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          if (loadedCount === frameCount) {
            setImages(loadedImages);
            setLoaded(true);
          }
        };
        loadedImages.push(img);
      }
    };

    loadImages();
  }, []);

  // Draw current frame to canvas based on scroll progress
  useEffect(() => {
    if (!loaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions to match window with Device Pixel Ratio for high quality
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      // Set actual internal resolution
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      // Set logical CSS size
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      
      // Enable high quality image smoothing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      drawFrame();
    };

    const drawFrame = () => {
      // Calculate which frame to show
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(scrollProgress * frameCount))
      );
      
      const img = images[frameIndex];
      if (!img) return;

      // Draw image covering the canvas (like object-fit: cover)
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        // Canvas is wider than image (relative)
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        // Canvas is taller than image (relative)
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      
      // Add a dark overlay to blend with our #060608 theme
      ctx.fillStyle = 'rgba(6, 6, 8, 0.4)'; // Lightened the overlay slightly for better clarity
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('resize', updateCanvasSize);
    updateCanvasSize(); // Initial draw

    return () => window.removeEventListener('resize', updateCanvasSize);
  }, [loaded, images, scrollProgress]);

  return (
    <div className="frames-container">
      <canvas ref={canvasRef} className="frames-canvas" />
    </div>
  );
};
