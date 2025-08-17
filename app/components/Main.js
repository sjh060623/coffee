// components/IcedAmericanoPage.js
"use client";

import Image from "next/image";
import IcedCoffeeSVG from "./Coffe";
import { useState } from "react";

export default function IcedAmericanoPage() {
  const [iced, setIced] = useState(true);
  return (
    <div className="bg-[#f9f6ef] w-full min-h-screen touch-action-none">
      {/* 상단 영역 */}
      <div className="relative w-full h-[420px] overflow-hidden touch-action-none">
        <IcedCoffeeSVG />
      </div>

      {/* 내용 영역 */}
      <div className="px-6 pt-4 pb-32">
        <h1 className="text-xl font-bold text-black">
          아이스 카페 아메리카노{" "}
          <span className="text-red-500 text-sm align-top">Best</span>
        </h1>
        <p className="text-sm text-gray-500">Iced Caffe Americano</p>
        <p className="text-xs text-gray-500 mt-2">
          진한 에스프레소에 시원한 정수물과 얼음을 더하여 스타벅스의 깔끔하고
          강렬한 에스프레소를 가장 부드럽고 시원하게 즐길 수 있는 커피
        </p>

        <p className="text-xl font-bold mt-4 text-black">4,700원</p>

        {/* HOT / ICED 버튼 */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-full mt-4 w-fit">
          <button
            className={
              iced
                ? "px-4 py-1 rounded-full bg-white text-gray-500 text-sm"
                : "px-4 py-1 rounded-full bg-black text-white text-sm"
            }
            onClick={() => setIced(false)}
          >
            HOT
          </button>
          <button
            className={
              iced
                ? "px-4 py-1 rounded-full bg-black text-white text-sm"
                : "px-4 py-1 rounded-full bg-white text-gray-500 text-sm"
            }
            onClick={() => setIced(true)}
          >
            ICED
          </button>
        </div>
      </div>

      {/* 주문 버튼 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-3 border-t border-gray-200 flex justify-center">
        <button className="bg-green-600 text-white text-lg font-semibold px-12 py-3 rounded-full">
          주문하기
        </button>
      </div>
    </div>
  );
}
