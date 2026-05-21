import Title from './components/Title'
import MiniTitle from './components/MiniTitle'
import Icon from './components/Icon'
import Button from './components/Button'
import avatar from './assets/avatar.jpeg'

const profile = {
  name: 'Jessica Randall',
  address: 'Tanta, Egypt',
  title: 'Full stack developer using Python',
}

const buttons = [
  { label: 'GitHub',    hoverColor: 'hover:bg-yellow-400 hover:text-black' },
  { label: 'Facebook',  hoverColor: 'hover:bg-blue-600' },
  { label: 'LinkedIn',  hoverColor: 'hover:bg-blue-700' },
  { label: 'Instagram', hoverColor: 'hover:bg-red-500' },
  { label: 'Twitter',   hoverColor: 'hover:bg-blue-900' },
]

export default function App() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-500">
      <div className="bg-gray-800 rounded-xl shadow-lg p-6 w-72 flex flex-col gap-3">

        <Icon src={avatar} alt={profile.name} />
        <Title text={profile.name} />
        <MiniTitle text={profile.address} />
        <p className="text-white text-center text-sm italic">"{profile.title}"</p>

        <div className="flex flex-col gap-2 mt-2">
          {buttons.map((btn) => (
            <Button key={btn.label} label={btn.label} hoverColor={btn.hoverColor} />
          ))}
        </div>

      </div>
    </div>
  )
}
