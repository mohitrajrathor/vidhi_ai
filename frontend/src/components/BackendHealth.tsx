import { useEffect, useState } from 'react'
import { getHealth } from '../api/auth';

const BackendHealth = () => {

    const [status, setStatus] = useState<string>('Loading...')
    const [error, setError] = useState<boolean>(false)

    useEffect(() => {
        const fetchHealth = async () => {
            try {
                const data = await getHealth()
                setStatus(data.status)
                setError(false)
            } catch (err) {
                console.error(err)
                setStatus('Error')
                setError(true)
            }
        }

        fetchHealth()
    }, [])

    return (
        <div className={`flex items-center gap-2 px-3 py-1 rounded-lg w-fit shadow-sm ${error ? 'bg-error text-error-content' : 'bg-success text-success-content'}`}>
            <span className="font-bold text-sm">Backend Health:</span>
            <div className={`badge badge-xs ${error ? 'badge-error' : 'badge-success'} border-current`}></div>
            <span className="font-mono text-sm">{status}</span>
        </div>
    )
}

export default BackendHealth
