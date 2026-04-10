'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoBannerProps {
  videoSources: {
    desktop: string;
    mobile?: string;
    webm?: string;
  };
  fallbackImage?: string;
  className?: string;
  desktopHeight?: string;
  mobileHeight?: string;
}

const VideoBanner: React.FC<VideoBannerProps> = ({
  videoSources,
  fallbackImage = '/video-fallback.jpg',
  className,
  desktopHeight = 'h-screen',
  mobileHeight = 'h-[70vh]',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  // Lazy-load video only when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Handle video load
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVisible) return;

    const handleLoadedData = () => {
      setTimeout(() => setShowVideo(true), 300); // small fade delay
      video.muted = true;
      video.play().catch(() => setIsPlaying(false));
    };

    const handleError = () => {
      setHasError(true);
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('error', handleError);
    };
  }, [isVisible]);

  // Toggle play/pause
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      if (isPlaying) {
        video.pause();
        setIsPlaying(false);
      } else {
        await video.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.error('Play toggle failed:', err);
    }
  };

  const currentVideoSource =
    isMobile && videoSources.mobile ? videoSources.mobile : videoSources.desktop;

  const getHeightStyle = () => {
    if (isMobile && mobileHeight.includes('['))
      return { height: mobileHeight.match(/h-\[(.+)\]/)?.[1] || '70vh' };
    if (desktopHeight.includes('['))
      return { height: desktopHeight.match(/h-\[(.+)\]/)?.[1] || '100vh' };
    return {};
  };

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full overflow-hidden bg-black -z-10', className)}
      style={getHeightStyle()}
    >
      {/* Show fallback image first */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-700',
          showVideo ? 'opacity-0' : 'opacity-100'
        )}
      >
        <Image
          src={fallbackImage}
          alt="Luxury limousine transportation service in Halton Hills, Ontario"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Lazy video - fades in after loaded */}
      {isVisible && (
        <video
          ref={videoRef}
          key={currentVideoSource}
          className={cn(
            'absolute inset-0 w-full h-full object-cover transition-opacity duration-700',
            showVideo ? 'opacity-100' : 'opacity-0'
          )}
          playsInline
          muted
          loop
          preload="none"
          poster={fallbackImage}
          autoPlay
        >
          {videoSources.webm && (
            <source src={videoSources.webm} type="video/webm" />
          )}
          <source src={currentVideoSource} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Optional play/pause button */}
      {showVideo && !hasError && (
        <div className="absolute bottom-6 right-6">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            onClick={togglePlay}
            className="h-12 w-12 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6 ml-0.5" />
            )}
          </Button>
        </div>
      )}

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
    </section>
  );
};

export default VideoBanner;
