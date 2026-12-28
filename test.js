async function fetchData() {
  const response = await fetch("http://localhost:8080/api/status")
  console.log("Meow")
  const data = await response.json()
  console.log(response, data)
}

fetchData()
