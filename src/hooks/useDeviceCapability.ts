import { useState, useEffect } from 'react';

interface DeviceCapability {
    isMobile: boolean;
    prefersReducedMotion: boolean;
    isLowEnd: boolean; // mobile OR reduced-motion
}

export function useDeviceCapability(): DeviceCapability {
    const [capability, setCapability] = useState<DeviceCapability>(() => {
        if (typeof window === 'undefined') return { isMobile: false, prefersReducedMotion: false, isLowEnd: false };

        const isMobile = window.innerWidth < 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        return { isMobile, prefersReducedMotion, isLowEnd: isMobile || prefersReducedMotion };
    });

    useEffect(() => {
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleChange = () => {
            const isMobile = window.innerWidth < 768 || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
            const prefersReducedMotion = motionQuery.matches;
            setCapability({ isMobile, prefersReducedMotion, isLowEnd: isMobile || prefersReducedMotion });
        };
        motionQuery.addEventListener('change', handleChange);
        window.addEventListener('resize', handleChange);
        return () => {
            motionQuery.removeEventListener('change', handleChange);
            window.removeEventListener('resize', handleChange);
        };
    }, []);

    return capability;
}
