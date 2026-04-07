import { useState, useRef } from "react";

const items = ["10%", "20%", "30%", "Winning"];

function App() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const rotationRef = useRef<number>(0);
  const speedRef = useRef<number>(0);
  const deceleratingRef = useRef<boolean>(false);

  const generateConicGradient = (items: string[]) => {
    const colors = ["#FAA4BD", "#71C0BB", "#4E6688", "#332D56"];
    const segmentAngle = 360 / items.length;

    const gradient = items
      .map((_, index) => {
        const startAngle = index * segmentAngle;
        const endAngle = startAngle + segmentAngle;
        const color = colors[index % colors.length];
        return `${color} ${startAngle}deg ${endAngle}deg`;
      })
      .join(", ");

    return `conic-gradient(${gradient})`;
  };

  const spin = () => {
    setResult(null);
    if (isSpinning) return;
    setIsSpinning(true);
    deceleratingRef.current = false;
    speedRef.current = 10;

    const animate = () => {
      rotationRef.current += speedRef.current;
      wheelRef.current!.style.transform = `rotate(${rotationRef.current}deg)`;

      if (deceleratingRef.current) {
        speedRef.current *= 0.97;

        if (speedRef.current < 0.3) {
          cancelAnimationFrame(animationRef.current!);
          finalizeRotation();
          return;
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const stop = () => {
    if (!isSpinning) return;
    deceleratingRef.current = true;
  };

  const finalizeRotation = () => {
    setIsSpinning(false);
    const finalAngle = rotationRef.current % 360 - 45;
    const segment = 360 / items.length;
    const index = Math.floor(((360 - finalAngle + segment / 2) % 360) / segment);
    setResult(items[index]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-3xl font-bold mb-6">Spin the Wheel</h1>
      <div className="relative w-64 h-64">
        <div
          ref={wheelRef}
          className="relative w-full h-full rounded-full border-4 border-gray-800 flex items-center justify-center"
          style={{
            background: generateConicGradient(items)
          }}
        >
          {items.map((item, index) => {
            const angle = (360 / items.length) * index - 45;
            const radius = 26;
            const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
            const y = 50 + radius * Math.sin((angle * Math.PI) / 180);
            return (
              <div
                key={item}
                className="absolute"
                style={{
                  left: `calc(${x}% - 20px)`,
                  top: `calc(${y}% - 12px)`,
                  width: "40px",
                  textAlign: "center",
                  pointerEvents: "none",
                  fontWeight: "bold",
                  color: "white",
                  fontSize: "16px",
                  transform: `rotate(${angle}deg)`
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
        {/* Center pointer */}
        <div className="absolute left-1/2 top-1/2 z-20" style={{ transform: "translate(-50%, -50%)" }}>
          <div className="w-10 h-10 bg-white border-4 border-gray-800 rounded-full flex items-center justify-center relative">
            <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-y-[12px] border-y-transparent border-l-[20px] border-l-[#242424]" />
          </div>
        </div>
      </div>

      <div className="mt-8 space-x-4 mb-5">
        <button
          onClick={spin}
          disabled={isSpinning}
          className="bg-transparent text-black text-[16px] border border-solid border-gray-800 font-bold px-6 py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-80 active:scale-95 transition-all duration-300"
        >
          Spin
        </button>
        <button
          onClick={stop}
          disabled={!isSpinning}
          className="bg-blue-800 text-white text-[16px] font-bold px-6 py-2 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-80 active:scale-95 transition-all duration-300"
        >
          Stop
        </button>
      </div>
      {result && (
        <div className="text-[20px] font-semibold text-green-600">
          You got: {result}
        </div>
      )}
    </div>
  );
}

export default App;
