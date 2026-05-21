import cartIcon from './assets/icon-add-to-cart.svg'

export default function Card({ image, name, category, price }) {
  return (
    <div className="flex flex-col">
      <div className="relative mb-9">
        <picture>
          <source media="(min-width: 768px)" srcSet={image.desktop} />
          <img
            src={image.mobile}
            alt={name}
            className="w-full rounded-xl object-cover aspect-[4/3]"
          />
        </picture>
        <button className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white border border-rose-300 text-rose-900 font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap hover:border-brand-red hover:text-brand-red transition-colors cursor-pointer">
          <img src={cartIcon} alt="" className="w-4 h-4" />
          Add to Cart
        </button>
      </div>

      <p className="text-rose-400 text-sm">{category}</p>
      <p className="text-rose-900 font-semibold text-base mt-0.5">{name}</p>
      <p className="text-brand-red font-semibold mt-0.5">${price.toFixed(2)}</p>
    </div>
  )
}
