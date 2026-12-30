import { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Play, RotateCcw, Pause, Trophy } from 'lucide-react';
import { sfx } from '../utils/sound';

type ArcadePhase = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

type ItemKind = 'sun' | 'flower' | 'flag' | 'storm';

interface FallingItem {
  id: number;
  x: number;
  y: number;
  vy: number;
  radius: number;
  kind: ItemKind;
}

const STORAGE_KEY = 'sapa_fansipan_best_m_v1';
const BASE_ALTITUDE = 1600;
const SUMMIT_ALTITUDE = 3143;

export function CloudCatchGame({
  muted,
  onToggleMute,
}: {
  muted: boolean;
  onToggleMute: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const [phase, setPhase] = useState<ArcadePhase>('MENU');
  const [altitude, setAltitude] = useState(BASE_ALTITUDE);
  const [lives, setLives] = useState(3);
  const [collected, setCollected] = useState(0);
  const [bestAltitude, setBestAltitude] = useState(BASE_ALTITUDE);
  const [reachedSummit, setReachedSummit] = useState(false);

  const stateRef = useRef({
    phase: 'MENU' as ArcadePhase,
    playerX: 0.5, // normalized 0..1
    targetX: 0.5,
    items: [] as FallingItem[],
    nextId: 1,
    spawnTimer: 0,
    altitude: BASE_ALTITUDE,
    lives: 3,
    collected: 0,
    summitNotified: false,
    keys: { left: false, right: false },
    lastTime: 0,
  });

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (!Number.isNaN(saved) && saved > BASE_ALTITUDE) {
        setBestAltitude(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistBest = useCallback((alt: number) => {
    setBestAltitude((prev) => {
      if (alt > prev) {
        try {
          localStorage.setItem(STORAGE_KEY, String(alt));
        } catch {
          // Ignore storage errors
        }
        return alt;
      }
      return prev;
    });
  }, []);

  const startGame = useCallback(() => {
    stateRef.current = {
      phase: 'PLAYING',
      playerX: 0.5,
      targetX: 0.5,
      items: [],
      nextId: 1,
      spawnTimer: 0.35,
      altitude: BASE_ALTITUDE,
      lives: 3,
      collected: 0,
      summitNotified: false,
      keys: { left: false, right: false },
      lastTime: performance.now(),
    };
    setAltitude(BASE_ALTITUDE);
    setLives(3);
    setCollected(0);
    setReachedSummit(false);
    setPhase('PLAYING');
  }, []);

  const togglePause = useCallback(() => {
    setPhase((prev) => {
      const next = prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev;
      stateRef.current.phase = next;
      if (next === 'PLAYING') {
        stateRef.current.lastTime = performance.now();
      }
      return next;
    });
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stateRef.current.phase !== 'PLAYING') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        stateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        stateRef.current.keys.right = true;
      }
      if (e.key === 'p' || e.key === 'P') {
        togglePause();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [togglePause]);

  // Main Canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 760;
    const height = 400;
    canvas.width = width;
    canvas.height = height;

    const drawScene = () => {
      const s = stateRef.current;
      const progress = Math.min(1, (s.altitude - BASE_ALTITUDE) / (SUMMIT_ALTITUDE - BASE_ALTITUDE));

      // Sky gradient shifts from misty dawn pine blue to crisp sunlit summit sky
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, progress > 0.7 ? '#1a3652' : '#244663');
      sky.addColorStop(0.55, progress > 0.7 ? '#4a728c' : '#5f8498');
      sky.addColorStop(1, '#dce5e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Subtle sun disc rising as player climbs higher
      const sunY = height * 0.52 - progress * height * 0.25;
      ctx.beginPath();
      ctx.arc(width * 0.78, sunY, 38, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(248, 232, 188, 0.78)';
      ctx.fill();

      // Distant Hoang Lien Son mountain silhouettes
      ctx.fillStyle = '#385768';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, 265);
      ctx.lineTo(130, 195);
      ctx.lineTo(240, 248);
      ctx.lineTo(395, 162);
      ctx.lineTo(540, 235);
      ctx.lineTo(660, 178);
      ctx.lineTo(width, 240);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Nearer pine ridge
      ctx.fillStyle = '#253f3a';
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, 318);
      ctx.lineTo(170, 275);
      ctx.lineTo(310, 312);
      ctx.lineTo(480, 268);
      ctx.lineTo(620, 305);
      ctx.lineTo(width, 282);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Foreground soft ground ridge
      ctx.fillStyle = '#1b312d';
      ctx.fillRect(0, height - 42, width, 42);

      // Summit progress line along top
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(24, 18, width - 48, 5);
      ctx.fillStyle = '#f2c14e';
      ctx.fillRect(24, 18, (width - 48) * progress, 5);

      // Falling items
      for (const item of s.items) {
        ctx.save();
        ctx.translate(item.x, item.y);
        if (item.kind === 'storm') {
          // Dark rain cloud
          ctx.fillStyle = '#2b323b';
          ctx.beginPath();
          ctx.arc(-11, 2, 12, 0, Math.PI * 2);
          ctx.arc(0, -5, 14, 0, Math.PI * 2);
          ctx.arc(12, 2, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#9aa8b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-6, 15);
          ctx.lineTo(-9, 23);
          ctx.moveTo(4, 15);
          ctx.lineTo(1, 23);
          ctx.stroke();
        } else if (item.kind === 'flower') {
          // Hoa đỗ quyên (pink-crimson mountain blossom)
          ctx.fillStyle = '#d9536f';
          for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5;
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * 8, Math.sin(angle) * 8, 6.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#f7e59d';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.kind === 'flag') {
          // Cờ đỉnh núi
          ctx.strokeStyle = '#f5f2e9';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-8, 15);
          ctx.lineTo(-8, -14);
          ctx.stroke();
          ctx.fillStyle = '#c93434';
          ctx.beginPath();
          ctx.moveTo(-7, -14);
          ctx.lineTo(14, -7);
          ctx.lineTo(-7, 0);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#f5c542';
          ctx.beginPath();
          ctx.arc(1, -7, 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden sun ray orb
          ctx.fillStyle = '#f2c14e';
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 240, 185, 0.75)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Player: woven bamboo backpack basket (gùi vùng cao)
      const px = 42 + s.playerX * (width - 84);
      const py = height - 56;
      ctx.save();
      ctx.translate(px, py);
      // Basket glow shadow
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 19, 30, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      // Woven basket body
      ctx.fillStyle = '#c99755';
      ctx.strokeStyle = '#6f4b21';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-30, -10);
      ctx.lineTo(30, -10);
      ctx.lineTo(22, 16);
      ctx.lineTo(-22, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Indigo brocade band
      ctx.fillStyle = '#1c3d5a';
      ctx.fillRect(-26, -1, 52, 7);
      // Subtle cream diamonds on band
      ctx.fillStyle = '#f3efe5';
      for (let dx = -16; dx <= 16; dx += 8) {
        ctx.beginPath();
        ctx.moveTo(dx, 0);
        ctx.lineTo(dx + 2.5, 2.5);
        ctx.lineTo(dx, 5);
        ctx.lineTo(dx - 2.5, 2.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      const s = stateRef.current;
      const dt = Math.min(0.05, (now - s.lastTime) / 1000 || 0.016);
      s.lastTime = now;

      if (s.phase === 'PLAYING') {
        // Keyboard velocity
        const keySpeed = 0.85;
        if (s.keys.left) s.targetX = Math.max(0, s.playerX - keySpeed * dt);
        if (s.keys.right) s.targetX = Math.min(1, s.playerX + keySpeed * dt);
        s.playerX += (s.targetX - s.playerX) * Math.min(1, dt * 14);

        // Difficulty scales slightly with altitude
        const speedMult = 1 + Math.min(1.1, (s.altitude - BASE_ALTITUDE) / 1800);

        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          s.spawnTimer = Math.max(0.38, 0.82 - (speedMult - 1) * 0.25);
          const roll = Math.random();
          let kind: ItemKind = 'sun';
          if (roll < 0.30) kind = 'storm';
          else if (roll < 0.62) kind = 'flower';
          else if (roll < 0.78) kind = 'flag';
          else kind = 'sun';

          s.items.push({
            id: s.nextId++,
            x: 42 + Math.random() * (width - 84),
            y: -26,
            vy: (155 + Math.random() * 85) * speedMult,
            radius: kind === 'storm' ? 20 : 16,
            kind,
          });
        }

        const px = 42 + s.playerX * (width - 84);
        const py = height - 56;
        const surviving: FallingItem[] = [];

        for (const item of s.items) {
          item.y += item.vy * dt;

          const dx = Math.abs(item.x - px);
          const dy = Math.abs(item.y - py);
          const caught = dx < 36 && dy < 24;

          if (caught) {
            if (item.kind === 'storm') {
              sfx.hitStorm(mutedRef.current);
              s.lives -= 1;
              setLives(s.lives);
              if (s.lives <= 0) {
                s.phase = 'GAME_OVER';
                setPhase('GAME_OVER');
                persistBest(Math.round(s.altitude));
              }
            } else {
              sfx.catchItem(mutedRef.current);
              const gain = item.kind === 'flag' ? 140 : item.kind === 'flower' ? 95 : 65;
              s.altitude += gain;
              s.collected += 1;
              const rounded = Math.round(s.altitude);
              setAltitude(rounded);
              setCollected(s.collected);
              persistBest(rounded);

              if (!s.summitNotified && rounded >= SUMMIT_ALTITUDE) {
                s.summitNotified = true;
                setReachedSummit(true);
                sfx.victory(mutedRef.current);
              }
            }
          } else if (item.y < height + 36) {
            surviving.push(item);
          }
        }
        s.items = surviving;
      }

      drawScene();
      rafRef.current = requestAnimationFrame(tick);
    };

    stateRef.current.lastTime = performance.now();
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [persistBest]);

  const handlePointerMove = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas || stateRef.current.phase !== 'PLAYING') return;
    const rect = canvas.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    stateRef.current.targetX = Math.max(0, Math.min(1, ratio));
  };

  return (
    <div className="bg-white border border-[#dce1db] rounded-lg overflow-hidden">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#dce1db] bg-[#f9faf8]">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#151b18]">
            Chinh phục đỉnh Fansipan
          </h3>
          <p className="text-xs text-[#4b5750] mt-0.5">
            Di chuyển gùi mây bằng chuột, chạm màn hình hoặc phím mũi tên (← / →)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-4 font-mono tabular-nums text-[#151b18]">
            <span>
              Độ cao: <strong>{altitude.toLocaleString('vi-VN')} m</strong>
            </span>
            <span className="text-[#c5ccc3]" aria-hidden="true">|</span>
            <span>
              Tim: <strong>{lives}/3</strong>
            </span>
            <span className="text-[#c5ccc3] hidden sm:inline" aria-hidden="true">|</span>
            <span className="hidden sm:inline">
              Kỷ lục: <strong>{bestAltitude.toLocaleString('vi-VN')} m</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#dce1db] bg-white text-[#4b5750] hover:text-[#151b18] transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            {(phase === 'PLAYING' || phase === 'PAUSED') && (
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-[#dce1db] bg-white text-[#151b18] hover:bg-[#f6f7f5] transition-colors whitespace-nowrap"
              >
                {phase === 'PAUSED' ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                {phase === 'PAUSED' ? 'Tiếp tục' : 'Tạm dừng'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="p-4 sm:p-6">
        <div className="relative max-w-[760px] mx-auto rounded-md overflow-hidden border border-[#dce1db] select-none touch-none">
          <canvas
            ref={canvasRef}
            onMouseMove={(e) => handlePointerMove(e.clientX)}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            onClick={(e) => handlePointerMove(e.clientX)}
            className="w-full h-auto block cursor-ew-resize"
            aria-label="Sân chơi hứng vật phẩm leo đỉnh Fansipan"
          />

          {/* Overlays */}
          {phase === 'MENU' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151b18]/58 backdrop-blur-[2px] p-6 text-center text-white">
              <h4 className="font-serif text-2xl sm:text-3xl font-semibold">
                Vươn tới mốc 3.143 m
              </h4>
              <p className="text-xs sm:text-sm text-white/90 max-w-md mt-2 leading-relaxed">
                Hứng nắng vàng (+65m), hoa đỗ quyên (+95m) và cờ đỉnh núi (+140m) để tăng độ cao. Tránh xa mây mưa đen kẻo mất tim nhé!
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#151b18] bg-[#f2c14e] hover:bg-[#e5b33d] rounded-md transition-colors"
              >
                <Play className="w-4 h-4" />
                Bắt đầu hành trình
              </button>
            </div>
          )}

          {phase === 'PAUSED' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151b18]/55 backdrop-blur-[2px] p-6 text-center text-white">
              <h4 className="font-serif text-2xl font-semibold">Đang tạm dừng</h4>
              <button
                type="button"
                onClick={togglePause}
                className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#151b18] bg-white hover:bg-[#f6f7f5] rounded-md transition-colors"
              >
                <Play className="w-4 h-4" />
                Tiếp tục chơi
              </button>
            </div>
          )}

          {phase === 'GAME_OVER' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#151b18]/72 backdrop-blur-[2px] p-6 text-center text-white">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-white/15 mb-3">
                <Trophy className="w-6 h-6 text-[#f2c14e]" />
              </div>
              <h4 className="font-serif text-2xl sm:text-3xl font-semibold">
                {reachedSummit ? 'Bạn đã chinh phục đỉnh Fansipan!' : 'Kết thúc lượt leo'}
              </h4>
              <p className="text-sm text-white/90 mt-2 tabular-nums">
                Độ cao đạt được: <strong>{altitude.toLocaleString('vi-VN')} m</strong> · Thu thập: <strong>{collected}</strong> vật phẩm
              </p>
              <button
                type="button"
                onClick={startGame}
                className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#151b18] bg-[#f2c14e] hover:bg-[#e5b33d] rounded-md transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Chơi lại
              </button>
            </div>
          )}
        </div>

        {/* Clean legend */}
        <div className="max-w-[760px] mx-auto mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5750]">
          <span>Nắng vàng: +65 m · Hoa đỗ quyên: +95 m · Cờ đỉnh núi: +140 m</span>
          <span>Mây mưa đen: −1 tim</span>
        </div>
      </div>
    </div>
  );
}
