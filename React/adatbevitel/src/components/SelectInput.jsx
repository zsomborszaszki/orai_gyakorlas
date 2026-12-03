import { useState } from "react";
export default function SelectInput(){

    const [kivalasztottVaros, setVaros] = useState("");
    const varosok = ["Budapest", "Debrecen", "Szeged"];

    return(
        <section>
            <h2>Legördülő menü</h2>
            <label htmlFor="varosSelect">Válasszon várost:</label>
            <select name="varosSelect" id="varosSelect" value={kivalasztottVaros} onChange={(e)=> setVaros(e.target.value)}>
                <option value="">Válasszon</option>
                {
                    varosok.map((varos) => (
                        <option key={varos} value={varos}>{varos}</option>
                    ))
                }
            </select>
            <p>Kiválasztott város: {kivalasztottVaros || "Nincs kiválasztva"}</p>
        </section>
    )
}