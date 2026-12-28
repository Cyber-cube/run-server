import { useState } from "react"

function StartServer() {
  const [started, setStarted] = useState(null)

  async function start() {
    setStarted(false)
    const response = await fetch('http://localhost:8080/api/launch', {
      method: "POST"
    }) 
    const data = await response.json()
    if (data.online) {
      setStarted(true)
    }
  }
  return (
    <div>
      { started === null ?
      <div></div> : 
        <div>{started ? "Online" : "Starting"}</div>
      }
      <div><button onClick={start}>Start Server</button></div>
    </div>
  )
}

export default StartServer
