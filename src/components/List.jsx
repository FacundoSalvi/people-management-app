import { Icon } from "@iconify/react";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { UpdateModal } from "./UpdateModal";
import * as bulmaToast from 'bulma-toast';

export function List() {
  const [listaPersonas, setListaPersonas] = useState([
  ]);
  const [valueInputName, setValueInputName] = useState("");
  const [valueInputAge, setValueInputAge] = useState(0);
  const [updateVisibility, setUpdateVisibility] = useState(false);
  const [filteredPerson, setFilteredPerson] = useState({});

  const deletePersona = (personaId) => {
    setListaPersonas(
      listaPersonas.filter((persona) => persona.id !== personaId),
    );
  };

  const agregarPersona = () => {
    if(valueInputName.length > 8 && valueInputAge > 0){
      setListaPersonas((prev) => [
        ...prev,
        {
          id: uuidv4(),
          nombre: valueInputName,
          edad: valueInputAge,
        },
      ]);
      bulmaToast.toast({
        message: 'Usuario agregado',
        type: "is-success",
        position: 'bottom-right'
      })
    } else{
      bulmaToast.toast({
        message: 'El nombre y la edad no pueden estar vacíos',
        type: "is-danger",
        position: 'bottom-right'
      })
    }
  };

  const displayModal = () => {
    setUpdateVisibility(true);
  };

  const selectPerson = (personaId) => {
    const personaFiltrada = listaPersonas.find(
      (persona) => persona.id === personaId,
    );
    setFilteredPerson(personaFiltrada);
  }

  const handleEdit = (personaId) => {
    displayModal();
    selectPerson(personaId);
  };

  return (
    <>
      <div>
        <input
          className="input"
          type="text"
          placeholder="Introduce un nombre"
          value={valueInputName}
          onChange={(e) => setValueInputName(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Introduce tu edad"
          value={valueInputAge}
          onChange={(e) => setValueInputAge(e.target.value)}
        ></input>
        <button onClick={agregarPersona} className="button">
          Agregar
        </button>

        <ul>
          {listaPersonas.map((persona) => (
            <li className="is-flex" key={persona.id}>
              <p>{persona.nombre}</p>

              <button
                className="icon has-text-danger"
                onClick={() => deletePersona(persona.id)}
              >
                <Icon icon="ic:baseline-delete-forever" />
              </button>

              <button className="icon has-text-info" onClick={() => handleEdit(persona.id)}>
                <Icon icon="ic:baseline-edit" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <UpdateModal
        visibility={updateVisibility}
        setVisibility={setUpdateVisibility}
        target={filteredPerson}
        setListaPersonas = {setListaPersonas}
        listaPersonas = {listaPersonas}
      />
    </>
  );
}

