import {useState} from 'react'
export default function TextInput(){

    const [textInputValue, setTextInputValue] = useState("Nagy");

    console.log(`Current input value: ${textInputValue}`)

    return(
        <section>
            <h2>Szövegbevitel</h2>
            <label htmlFor="textInput">Text Input: </label>
            <input type="text" placeholder="Enter the text here" id="textInput" name="textInput" value={textInputValue}
            onChange={(e) => setTextInputValue(e.target.value)}/>
        </section>
    )
}