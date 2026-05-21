export default function Button({ label, hoverColor }) {
  return (
    <button
      className={`w-full py-2 rounded bg-gray-600 text-white font-semibold transition-colors cursor-pointer ${hoverColor}`}
    >
      {label}
    </button>
  )
}
