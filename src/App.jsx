import Card from './Card'
import emptyCart from './assets/illustration-empty-cart.svg'

import waffleMobile from './assets/image-waffle-mobile.jpg'
import waffleDesktop from './assets/image-waffle-desktop.jpg'
import cremeBruleeMobile from './assets/image-creme-brulee-mobile.jpg'
import cremeBruleeDesktop from './assets/image-creme-brulee-desktop.jpg'
import macaronMobile from './assets/image-macaron-mobile.jpg'
import macaronDesktop from './assets/image-macaron-desktop.jpg'
import tiramisuMobile from './assets/image-tiramisu-mobile.jpg'
import tiramisuDesktop from './assets/image-tiramisu-desktop.jpg'
import baklavaMobile from './assets/image-baklava-mobile.jpg'
import baklavaDesktop from './assets/image-baklava-desktop.jpg'
import meringueMobile from './assets/image-meringue-mobile.jpg'
import meringueDesktop from './assets/image-meringue-desktop.jpg'
import cakeMobile from './assets/image-cake-mobile.jpg'
import cakeDesktop from './assets/image-cake-desktop.jpg'
import brownieMobile from './assets/image-brownie-mobile.jpg'
import brownieDesktop from './assets/image-brownie-desktop.jpg'
import pannaCottaMobile from './assets/image-panna-cotta-mobile.jpg'
import pannaCottaDesktop from './assets/image-panna-cotta-desktop.jpg'

const products = [
  { image: { mobile: waffleMobile, desktop: waffleDesktop }, name: 'Waffle with Berries', category: 'Waffle', price: 6.50 },
  { image: { mobile: cremeBruleeMobile, desktop: cremeBruleeDesktop }, name: 'Vanilla Bean Crème Brûlée', category: 'Crème Brûlée', price: 7.00 },
  { image: { mobile: macaronMobile, desktop: macaronDesktop }, name: 'Macaron Mix of Five', category: 'Macaron', price: 8.00 },
  { image: { mobile: tiramisuMobile, desktop: tiramisuDesktop }, name: 'Classic Tiramisu', category: 'Tiramisu', price: 5.50 },
  { image: { mobile: baklavaMobile, desktop: baklavaDesktop }, name: 'Pistachio Baklava', category: 'Baklava', price: 4.00 },
  { image: { mobile: meringueMobile, desktop: meringueDesktop }, name: 'Lemon Meringue Pie', category: 'Pie', price: 5.00 },
  { image: { mobile: cakeMobile, desktop: cakeDesktop }, name: 'Red Velvet Cake', category: 'Cake', price: 4.50 },
  { image: { mobile: brownieMobile, desktop: brownieDesktop }, name: 'Salted Caramel Brownie', category: 'Brownie', price: 4.50 },
  { image: { mobile: pannaCottaMobile, desktop: pannaCottaDesktop }, name: 'Vanilla Panna Cotta', category: 'Panna Cotta', price: 6.50 },
]

export default function App() {
  return (
    <div className="min-h-screen bg-rose-50 px-6 py-10 md:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-8 lg:items-start">

        {/* Product grid */}
        <div className="flex-1 w-full">
          <h1 className="text-rose-900 font-bold text-4xl mb-8">Desserts</h1>
          <div className="product-grid">
            {products.map((product) => (
              <Card key={product.name} {...product} />
            ))}
          </div>
        </div>

        {/* Empty cart */}
        <div className="w-full lg:w-80 bg-white rounded-2xl p-6 lg:sticky lg:top-8">
          <h2 className="text-brand-red font-bold text-2xl mb-6">Your Cart (0)</h2>
          <div className="flex flex-col items-center gap-4 py-6">
            <img src={emptyCart} alt="Empty cart" className="w-32 h-32" />
            <p className="text-rose-500 font-semibold text-sm text-center">
              Your added items will appear here
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}
