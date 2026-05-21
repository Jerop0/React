export default function Icon({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-24 h-24 rounded-full object-cover mx-auto block"
    />
  )
}
