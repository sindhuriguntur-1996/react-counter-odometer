import { useEffect, useState } from "react";

interface OdometerNumberProps {
  value: number;
}

const OdometerNumber: React.FC<OdometerNumberProps> = ({ value }) => {
  const [prevValue, setPrevValue] = useState<number>(value);
  const [animating, setAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (value !== prevValue) {
      setAnimating(true);
      const timer = setTimeout(() => {
        setPrevValue(value);
        setAnimating(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [value, prevValue]);

  // Convert numbers to arrays of digits
  const prevDigits = prevValue.toString().split("");
  const newDigits = value.toString().split("");

  // Pad shorter number with zeros for smooth animation
  const maxLength = Math.max(prevDigits.length, newDigits.length);
  while (prevDigits.length < maxLength) prevDigits.unshift("0");
  while (newDigits.length < maxLength) newDigits.unshift("0");

  return (
    <div className="flex gap-1">
      {newDigits.map((digit, index) => (
        <div
          key={index}
          className="relative w-6 h-12 overflow-hidden flex items-center justify-center"
        >
          {/* Previous digit */}
          {animating && (
            <span className="absolute text-4xl font-bold animate-slideUpFadeOut">
              {prevDigits[index]}
            </span>
          )}

          {/* Current digit */}
          <span
            className={`absolute text-4xl font-bold ${
              animating ? "animate-slideUpFadeIn" : ""
            }`}
          >
            {digit}
          </span>
        </div>
      ))}
    </div>
  );
};

export default OdometerNumber;
