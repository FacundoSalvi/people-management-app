//
import { useState, useEffect } from "react";
import * as bulmaToast from 'bulma-toast';

export function UpdateModal({ visibility, setVisibility, target, setListaPersonas, listaPersonas }) {
  const [modalStyles, setModalStyles] = useState("is-hidden");
  const [updateName, setUpdateName] = useState("");
  const [updateAge, setUpdateAge] = useState(0);
  
  useEffect(() => {
    if (visibility) {
      setModalStyles("modal is-active");
    } else {
      setModalStyles("is-hidden");
    }
  }, [visibility]);

  const saveChanges = ()=>{
    
    if(updateName.length > 8 && updateAge > 0 && updateAge < 150){
      const newUser = {id: target.id, nombre: updateName, edad: updateAge}
      const indexTarget = listaPersonas.findIndex((persona => persona === target));
      const newLista = [...listaPersonas];
      setListaPersonas(newLista.with(indexTarget, newUser));
      setVisibility(false);
      bulmaToast.toast({
        message: "Datos actualizados",
        type: "is-success",
        position: "bottom-right"
      })
    } else{
      setVisibility(false);
      bulmaToast.toast({
        message: "Error: los datos no pueden estar vacíos",
        type: "is-danger",
        position: "bottom-right"
      })
    }
  }


  return (
    <div className={modalStyles}>
      <div className="modal-background"></div>
      <div className="modal-card">
        <header className="modal-card-head">
          <p className="modal-card-title">Edit User</p>
        </header>
        <section className="modal-card-body"></section>
        <label for="name" className="has-text-warning">
          Nuevo Nombre:
        </label>
        <input id="name" className="input is-primary" type="text" onChange={(e) => setUpdateName(e.target.value)}/>
        <label for="age" className="has-text-warning">
          Cambiar edad
        </label>
        <input id="age" className="input is-primary" type="number" onChange={(e) => setUpdateAge(e.target.value)}/>
        <footer className="modal-card-foot">
          <div className="buttons">
            <button className="button is-success" onClick={saveChanges}>Save changes</button>
            <button className="button" onClick={() => setVisibility(false)}>
              Cancel
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
//Qué necesito ahora? Poder acceder a la lista para así modificarla
