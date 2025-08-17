// components/IcedCoffeeSVG.js
"use client";

import { useSpring, useSprings, animated, config } from "@react-spring/web";
import { useEffect, useState, useCallback } from "react";

export default function IcedCoffeeSVG() {
  const handleMouseUp = () => {
    resetPosition();
  };
  const [strawSpring, strawApi] = useSpring(() => ({
    strawRotate: 2.5,
    config: { tension: 70, friction: 10 },
  }));

  const [cupSpring, cupApi] = useSpring(() => ({
    x: 0,
    y: 0,
    rotate: 0,
    config: config.stiff,
  }));

  const [iceCount, setIceCount] = useState(5);
  const [iceSprings, iceApis] = useSprings(iceCount, (index) => ({
    x: 0,
    y: 0,
    rotate: 0,
  }));

  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    setDragging(true);
    setOffset({
      x: e.clientX - cupSpring.x.get(),
      y: e.clientY - cupSpring.y.get(),
    });
  };

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const resetPosition = useCallback(() => {
    cupApi.start({ x: 0, y: 0, rotate: 0 });
    strawApi.start({ strawRotate: 0 });
    iceApis.start(() => ({ x: 0, y: 0, rotate: 0 }));
    setDragging(false);
  }, [cupApi, strawApi, iceApis]);

  const handleMouseMove = (e) => {
    if (dragging) {
      const mouseX = e.clientX - offset.x;
      const mouseY = e.clientY - offset.y;
      if (mouseX < -120 || mouseX > 120 || mouseY < -120 || mouseY > 120) {
        resetPosition();
        return;
      }

      let newX = clamp(mouseX, -60, 60);
      let newY = clamp(mouseY, -60, 60);
      const r = clamp((newX + newY) * 0.03, -10, 10);

      cupApi.start({ x: newX, y: newY, rotate: r });
      strawApi.start({ strawRotate: -r * 2 });

      iceApis.start((i) => {
        const jitter = (Math.random() - 0.5) * 4;
        return {
          x: newX * 0.1 + jitter,
          y: newY * 0.1 + jitter,
          rotate: r * 0.5 + jitter * 0.3,
        };
      });
    }
  };

  useEffect(() => {
    strawApi.start({ strawRotate: -3 });
  }, [strawApi]);
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragging) return;

      const mouseX = e.clientX - offset.x;
      const mouseY = e.clientY - offset.y;

      const isOutOfBounds =
        mouseX < -120 || mouseX > 120 || mouseY < -120 || mouseY > 120;

      if (isOutOfBounds) {
        resetPosition(); // 범위 초과 시 위치 초기화
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [dragging, offset, resetPosition]);
  const addIce = () => {
    if (iceCount < 5) setIceCount(iceCount + 1);
  };
  const removeIce = () => {
    if (iceCount > 0) setIceCount(iceCount - 1);
  };

  // 각 얼음의 기본 위치 오프셋 정의
  const icePositions = [
    { x: 85, y: 130 },
    { x: 100, y: 120 },
    { x: 70, y: 120 },
    { x: 100, y: 140 },
    { x: 82, y: 150 },
  ];

  /** 모바일 */

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setDragging(true);
    setOffset({
      x: touch.clientX - cupSpring.x.get(),
      y: touch.clientY - cupSpring.y.get(),
    });
  };

  const handleTouchMove = (e) => {
    if (!dragging) return;

    e.preventDefault();
    const touch = e.touches[0];
    const mouseX = touch.clientX - offset.x;
    const mouseY = touch.clientY - offset.y;

    if (mouseX < -120 || mouseX > 120 || mouseY < -120 || mouseY > 120) {
      resetPosition();
      return;
    }

    let newX = clamp(mouseX, -60, 60);
    let newY = clamp(mouseY, -60, 60);
    const r = clamp((newX + newY) * 0.03, -10, 10);

    cupApi.start({ x: newX, y: newY, rotate: r });
    strawApi.start({ strawRotate: -r * 2 });

    iceApis.start((i) => {
      const jitter = (Math.random() - 0.5) * 4;
      return {
        x: newX * 0.1 + jitter,
        y: newY * 0.1 + jitter,
        rotate: r * 0.5 + jitter * 0.3,
      };
    });
  };

  const handleTouchEnd = () => {
    resetPosition();
  };

  return (
    <div className="w-full h-[400px] rounded-2xl flex flex-col items-center justify-center bg-[#faf1d9] overflow-hidden touch-action-none">
      <div className="mb-4 space-x-2">
        <button
          onClick={removeIce}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          - Ice
        </button>
        <button
          onClick={addIce}
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          + Ice
        </button>
      </div>

      <div
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchMove={(e) => e.preventDefault()}
      >
        <animated.div
          className="touch-action-none"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ ...cupSpring, cursor: dragging ? "grabbing" : "grab" }}
        >
          <svg
            width="200"
            height="240"
            viewBox="0 0 200 240"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <clipPath id="cupClip">
                <path d="M60 100 C58 170, 75 220, 75 230 L125 230 C125 220, 142 170, 140 100 Z" />
              </clipPath>
            </defs>

            {/* 컵 본체 */}
            <path
              d="M60 100 C58 170, 75 220, 75 230 L125 230 C125 220, 142 170, 140 100 Z"
              fill="#fff"
              stroke="green"
              strokeWidth="4"
              fillOpacity="0.8"
            />

            {/* 액체 */}
            <path
              d="M65 110 C63 170, 80 220, 80 230 L125 230 C120 220, 137 170, 135 110 Z"
              fill="#4b2e14"
              clipPath="url(#cupClip)"
              fillOpacity="0.95"
            />

            {/* 얼음 조각들 */}
            {iceSprings.map((spring, i) => (
              <animated.path
                key={i}
                d={`M${icePositions[i].x},${icePositions[i].y} L${
                  icePositions[i].x + 10
                },${icePositions[i].y - 5} L${icePositions[i].x + 20},${
                  icePositions[i].y
                } L${icePositions[i].x + 15},${icePositions[i].y + 10} L${
                  icePositions[i].x + 5
                },${icePositions[i].y + 10} Z`}
                fill="#a0522d"
                opacity={0.9 - i * 0.1}
                style={spring}
              />
            ))}

            {/* 뚜껑 */}
            <path
              d="M60 100 Q100 20 140 100"
              fill="white"
              stroke="white"
              strokeWidth="6.5"
              fillOpacity="0.8"
            />
            <ellipse cx="100" cy="100" rx="40" ry="5" fill="#ddd" />

            {/* 빨대 */}
            <animated.rect
              x="95"
              y="50"
              width="10"
              height="150"
              fill="green"
              rx="2"
              style={{
                transformOrigin: "center bottom",
                transformBox: "fill-box",
                rotate: strawSpring.strawRotate,
              }}
            />

            <ellipse
              cx="100"
              cy="65"
              rx="12"
              ry="5"
              fill="#888"
              opacity="0.4"
            />
            <path
              d="M60 100 C58 170, 75 220, 75 230 L125 230 C125 220, 142 170, 140 100 Z"
              fill="none"
              stroke="white"
              strokeWidth="5"
            />
          </svg>
        </animated.div>
      </div>
    </div>
  );
}
