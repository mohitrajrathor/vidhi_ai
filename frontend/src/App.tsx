import './App.css'
import BackendHealth from './components/BackendHealth'


function App() {

  return (
    <>
      <div className='h-screen grid place-content-center'>
        <h1 className='text-4xl'>Vidhi Ai - A Legal Adviser</h1>
        <div className='m-3'>
          <div className='flex w-full justify-center'>
            <BackendHealth />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
