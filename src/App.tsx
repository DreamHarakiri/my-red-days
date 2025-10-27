
import { useState } from 'react';
import './App.css'
import { ButtonUI } from './components/UI/ButtonUI/buttonUI'
import { InputUI } from './components/UI/InputUI/inputUI'
import { CardUI } from './components/UI/CardUI/cardUI';
import { ModalUI } from './components/UI/modalUI/modalUI';

function App() {
  const [input, setInput] = useState(null);
  return (
    <>


      <ModalUI title='test modal' content='test content' onClose={() => console.log('close modal')} />
    </>
  )
}

export default App
