import { useEffect, useState } from "react"

function ServerStatus() {
  const [status, setStatus] = useState(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    async function fetchStatus() {
      console.log("Heheh")
      const response = await fetch('https://ejesrqpx-express-run-server-backend.apps-6.websson.cloud/api/status')
      console.log("Meow 67")
      if (!response.ok) {
        throw new Error(`${response.status}`)
      }
      const data = await response.json()
      setStatus(data.online)
      console.log(data)
    }
    console.log("Meow meow")
    fetchStatus()
  }, [count])
  return (
    <div>
      { status === null ?
      <div>Fetching...</div> : 
        <div>{status ? "Online" : "Offline"}</div>
      }
      <div><button onClick={() => setCount((c) => c+1)}>Recheck</button></div>
    </div>
  )
}

export default ServerStatus
