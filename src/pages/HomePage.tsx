import React, { useEffect, useState, useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import type { Engine } from 'tsparticles-engine';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AuthModal } from '@/components/AuthModal';
import { useAuthStore } from '@/hooks/useAuthStore';
import { useTheme } from '@/hooks/use-theme';
import { useNavigate } from 'react-router-dom';
export function HomePage() {
  const [init, setInit] = useState(false);
  const openAuthModal = useAuthStore(s => s.openAuthModal);
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  useEffect(() => {
    if (!isDark) {
      toggleTheme();
    }
  }, [isDark, toggleTheme]);
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine as any);
    setInit(true);
  }, []);
  const particlesOptions = {
    background: {
      color: {
        value: '#101419',
      },
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: 'repulse',
        },
        resize: true,
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: '#00ff84',
      },
      links: {
        color: '#00beff',
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: 'none' as const,
        enable: true,
        outModes: {
          default: 'bounce' as const,
        },
        random: false,
        speed: 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.3,
      },
      shape: {
        type: 'circle' as const,
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#101419] text-white overflow-hidden">
      {init && <Particles id="tsparticles" options={particlesOptions as any} />}
      <Particles init={particlesInit} id="tsparticles" options={particlesOptions as any} />
      <div className="relative z-10 flex flex-col items-center text-center p-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-cyber-green font-mono tracking-widest mb-4">
            NEXUS CTF
          </h1>
          <div className="font-mono text-lg md:text-2xl text-electric-blue bg-black bg-opacity-50 p-4 rounded-lg border border-electric-blue/30 min-h-[60px]">
            <span className="text-cyber-green">user@nexus-ctf:~$ </span>
            <TypeAnimation
              sequence={['login', 2000, 'register', 2000, 'compete', 2000, 'conquer.', 2000]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <Button
            onClick={() => openAuthModal('register')}
            className="font-mono text-lg px-8 py-6 bg-transparent border-2 border-cyber-green text-cyber-green rounded-none hover:bg-cyber-green hover:text-black hover:shadow-glow-green transition-all duration-300"
          >
            [ Register ]
          </Button>
          <Button
            onClick={() => openAuthModal('login')}
            className="font-mono text-lg px-8 py-6 bg-transparent border-2 border-electric-blue text-electric-blue rounded-none hover:bg-electric-blue hover:text-black hover:shadow-glow-blue transition-all duration-300"
          >
            [ Sign In ]
          </Button>
        </motion.div>
      </div>
      <AuthModal />
      <footer className="absolute bottom-4 text-center text-muted-foreground/50 text-sm w-full">
          <p>Built with ��️ at Cloudflare</p>
      </footer>
    </div>
  );
}