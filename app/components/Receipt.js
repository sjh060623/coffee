export default function Receipt() {
  return (
    <div className="bg-blue-400 min-h-screen flex items-center justify-center">
      <div className="bg-white w-80 p-4 rounded-b-md shadow-md relative">
        <h2 className="text-center font-bold text-lg pb-2 text-black">
          RECEIPT
        </h2>

        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <div className="flex justify-between">
            <span>아이스 카페 아메리카노</span>
            <span>4,700원</span>
          </div>
          <div className="flex justify-between">
            <span>Grande</span>
            <span>600원</span>
          </div>
          <div className="flex justify-between">
            <span>카라멜 드리즐</span>
            <span>800원</span>
          </div>
        </div>

        <div className="border-t border-black text-black mt-4 pt-2 flex justify-between font-semibold">
          <span>TOTAL</span>
          <span>6,100원</span>
        </div>

        {/* 바코드 */}
        <div className="mt-4 flex space-x-1 justify-center">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`bg-black ${
                i % 2 === 0 ? "h-8 w-[2px]" : "h-6 w-[3px]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
