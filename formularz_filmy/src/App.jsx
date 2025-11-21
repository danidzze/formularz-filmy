import { useState } from "react"


function App() {
const [tytuł, rodzaj] = useState("")
const selectedtytuł = tytuł;


return (
  <>
  <form>
  <label onSubmit={tytuł}>Tytuł filmu:
      <input type="text"/>
  </label>
      <label>Rodzaj</label>
          <select>
              <option value=""></option>
              <option value="1">Komedia</option>
              <option value="2">Obyczajowy</option>
              <option value="3">Sensacyjny</option>
              <option value="4 ">Horror </option>
          </select>
  </form>
    <button type="submit">Dodaj</button>
  </>
)

console.log(selectedtytuł)


}


export default App
