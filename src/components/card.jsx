export default function Card({ value, suit, symbol }) {
  return (
    <div className="w-16 h-24 sm:w-20 sm:h-28 bg-white border border-gray-400 rounded-lg shadow-md flex flex-col justify-between p-2 select-none">
      <span className="text-base font-bold">{value}</span>
      <div className="flex flex-col items-center justify-center flex-1">
        <span className="text-2xl">{symbol}</span>
        <span className="text-lg font-bold text-black">{value}</span>
      </div>
    </div>
  );
}
