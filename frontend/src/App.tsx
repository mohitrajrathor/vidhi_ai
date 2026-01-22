import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className='min-h-screen flex items-center justify-center bg-gray-50 p-6'>
        <section className='bg-white/90 dark:bg-gray-800 dark:text-white ring-1 ring-gray-200 rounded-xl shadow-md p-8 max-w-md w-full text-center'>
          <header>
        <h1 className='text-3xl md:text-4xl font-extrabold mb-2'>Welcome to Vidhi AI</h1>
        <p className='text-sm md:text-base text-gray-600 dark:text-gray-300'>
          A legal help chatbot that simplifies legal processes and knowledge.
        </p>
          </header>

          <div className='mt-6'>
        <div className='inline-flex items-center gap-4 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full'>
          <span className='text-sm text-gray-500'>Reviews</span>
          <span aria-live='polite' className='text-2xl font-bold'>{count}</span>
        </div>

        <div className='mt-4 flex items-center justify-center gap-3'>
          <button
            type='button'
            aria-label='Give thumbs up'
            onClick={() => setCount(count + 1)}
            className='btn btn-soft btn-primary'
          >
            <span className='text-lg'>👍</span>
            <span className='hidden sm:inline'>Like</span>
          </button>

          <button
            type='button'
            aria-label='Give thumbs down'
            onClick={() => setCount(Math.max(0, count - 1))}
            disabled={count === 0}
            className='btn btn-soft btn-warning'
          >
            <span className='text-lg'>👎</span>
            <span className='hidden sm:inline'>Dislike</span>
          </button>
        </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
