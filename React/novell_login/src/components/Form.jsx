import {useState} from 'react'
export default function Form() {
    
    const [formData, setFormData] = useState({
        username:'',
        password:'',
        CoE:'',
        webServer:'',
        role:'',
        signOn:[]
    })

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target
        setFormData(prevState => ({...prevState, [name]: type==='checkbox' ? checked : value}))
    }

    const handleSubmit = (e) =>{
         e.preventDefault()
        console.log(formData)
    } 

    return (
        <main>
            <section className="container">
                <h2>Novell Services Login</h2>
                <form onSubmit={handleSubmit}>

                <div className="form-row">
                    <label>Username:</label>
                    <input type="text" name="username" onChange={handleChange} />
                </div>

                <div className="form-row">
                    <label>Password:</label>
                    <input type="password" name="password" onChange={handleChange} />
                </div>

                <div className="form-row">
                    <label>City of Employment:</label>
                    <input type="text" name="CoE" onChange={handleChange}/>
                </div>

                <div className="form-row">
                    <label>Web Server:</label>
                    <select name="webServer" onChange={handleChange}>
                        <option value="">-- Choose a server --</option>
                        <option value="server1">Server1</option>
                        <option value="server2">Server2</option>
                    </select>
                </div>

                <div className="form-row">
                    <label>Please specify your role:</label>
                    <div className="checkbox-group" name="role" onChange={handleChange}>
                        <label><input type="radio" name="role" /> Admin</label>
                        <label><input type="radio" name="role" /> Engineer</label>
                        <label><input type="radio" name="role" /> Manager</label>
                        <label><input type="radio" name="role" /> Guest</label>
                    </div>
                </div>

                <div className="form-row">
                    <label>Single Sign-on to the following:</label>
                    <div className="checkbox-group" name="signOn" onChange={handleChange}>
                        <label><input type="checkbox"  /> Mail</label>
                        <label><input type="checkbox" /> Payroll</label>
                        <label><input type="checkbox"/> Self-service</label>
                    </div>
                </div>

                <div className="button-group">
                    <input type="submit">Login</input>
                    <input type="reset">Reset</input>
                </div>
        </form>
            </section>
        </main>
    );
}