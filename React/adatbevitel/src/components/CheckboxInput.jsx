import {useState} from 'react'
export default function CheckboxInput(){
    
    const [kedvenc, setKedvenc] = useState([]);

    const handleKedvencChange = (e) => {
        console.log(`Checkbox for ${e.target.value} changed to ${e.target.checked}`);
        const {value, checked} = e.target;
        setKedvenc(prev => {
            console.log('Previous state: ',prev);
            console.log('New value: ', value);
            if(checked){
                return[...prev,value];
            } else{
                return prev.filter(item => item !== value);
            }
        })

    }
    return(
        <section>
            <h2>Jelölőnégyzet</h2>
            <p>Kedvenc gyümölcs kiválasztása</p>
            {
            ["Alma","Banán", "Cseresznye","Dinnye","Málna"].map((gyumi) => (
                <label key={gyumi} style={{display:"block", marginBottom:"5px" }}>
                <input type="checkbox"
                name="gyumolcs"
                value={gyumi}
                checked={kedvenc.includes(gyumi)}
                onChange={handleKedvencChange} />
                {gyumi}
                </label>
            ))
            }
        </section>
    )
}