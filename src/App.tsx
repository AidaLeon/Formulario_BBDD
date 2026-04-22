import {  useEffect, useState, type ChangeEvent } from "react";
import "./App.css";
import {  type Data } from "./Data.interface";
import { supabase } from "./bbdd/supabase";

export function App() {
  // Valores del formulario y sus errores
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const[category, setCategory] = useState("");
  const [priority, setPriority] = useState(1);
  const [email, setEmail] = useState("");
  const [errorTitle, setErrorTitle] = useState("");
  const [errorDescription, setErrorDescription] = useState("");
  const [errorCategory, setErrorCategory] = useState("");
  const [errorPriority, setErrorPriority] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  

  // creamos lista de nuestra interfaz de los datos del formulario, 
  // y traermos el array vacio, para ir añadiendo
  const [list, setlist] = useState<Data[]>([]);
 

  // para hacer disable el boton 

  const[isSending, setIsSending] = useState(false);

    const hasErrors =
      !!errorTitle ||
      !!errorDescription ||
      !!errorPriority ||
      !!errorEmail ||
      !!errorCategory ||
      !title ||
      !description ||
      !priority ||
      !category ||
      !email;


      const [correctsend, setCorrectsend] = useState(false);
      const [submissionError, setSubmissionError] = useState<string | null>(null);


  // ordenamos la lista de los datos de forma descendiente

  const sortedList = [...list].sort((a, b) => b.id - a.id);


  // traemos los datos de la bbdd
  useEffect(() => {
    const fetchData = async () => {
      const {data, error} = await supabase.from("tickets").select("*").order("id", { ascending: false });
      if (error) {
        console.log("Error al obtener los datos:", error);
      } else {
        setlist(data || []);
      }
    };
    fetchData();
  }, []);


  // VALIDACIONES 
  const validationTitle = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const toUppercaseValue = value.charAt(0).toUpperCase() + value.slice(1);
    if (toUppercaseValue.length > 60 || toUppercaseValue.length < 5) {
      setErrorTitle("El titulo debe tener entre 5 y 60 caracteres");
    } else {
      setErrorTitle("");
    }
    setTitle(toUppercaseValue);
  };


  const validationDescription = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const toUppercaseValue = value.charAt(0).toUpperCase() + value.slice(1);


    if (toUppercaseValue.length > 500 || toUppercaseValue.length < 20) {
      setErrorDescription(
        "La descripcion debe tener entre 20 y 500 caracteres",
      );
    } else {
      setErrorDescription("");
    }
    setDescription(toUppercaseValue);
  };

  const validationCategory = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const toUppercaseValue = value.charAt(0).toUpperCase() + value.slice(1);
    if (toUppercaseValue.length === 0 || toUppercaseValue.slice(0, 1) === " ") {
      setErrorCategory("Debes de poner una categoria");
    } else {
      setErrorCategory("");
    }
    setCategory(toUppercaseValue);
  }
  const validationEmail = (e: ChangeEvent<HTMLInputElement>) => {

    // validación del email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(e.target.value)) {
      setErrorEmail("Escribe un correo valido");
    } else {
      setErrorEmail("");
    }
    setEmail(e.target.value);
  };

  const validationPriority = (e: ChangeEvent<HTMLInputElement>) => {
    if (Number(e.target.value) > 5 || Number(e.target.value) < 1) {
      setErrorPriority("La prioridad debe estar entre 1 y 5");
    } else {
      setErrorPriority("");
    }
    setPriority(Number(e.target.value));
  };

  // ENVIAMOS FORMULARIO, añadimos los datos a la lista
  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setSubmissionError(null);

    // simulamos que tarda 3 segundos, asi pruebo la funcion del boton
    
      const data: Data = {
      id: Date.now(),
      title,
      description,
      category,
      priority,
      email,
    }

    const { error } = await supabase.from("tickets").insert([data]);
    if (error) {
      setSubmissionError("Error al enviar el formulario " + error.message);
      setIsSending(false);
    } else {
      setCorrectsend(true);
      setlist((prev) => [...prev, data]);
      handleReset();
      setIsSending(false);
      setSubmissionError(null);
    }
    
  };

  // borramos datos del formulario
  const handleReset = () => {
    setTitle("");
    setDescription("");
    setCategory("");
    setPriority(1);
    setEmail("");
    setErrorTitle("");
    setErrorDescription("");
    setErrorCategory("");
    setErrorPriority("");
    setErrorEmail("");
    setTimeout(() => {
      setCorrectsend(false);
    }, 3000);
    
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Formulario</h1>
        <label htmlFor="title">Titulo</label>
        <input
          type="text"
          id="title"
          name="title"
          placeholder="Escribe el titulo"
          required
          value={title}
          onChange={validationTitle}
        />
        {errorTitle && <p className="error">{errorTitle}</p>}


        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          name="description"
          placeholder="Escribe la descripción"
          required
          value={description}
          onChange={validationDescription}
        />
        {errorDescription && <p className="error">{errorDescription}</p>}

        <label htmlFor="category">Categoría</label>
        <input
          type="text"
          id="category"
          name="category"
          placeholder="Escribe la categoría"
          required
          value={category}
          onChange={validationCategory}
        />
        {errorCategory && <p className="error">{ errorCategory}</p>}


        <label htmlFor="priority">Prioridad</label>
        <input
          type="number"
          id="priority"
          name="priority"
          min={1}
          max={5}
          required
          value={priority}
          onChange={validationPriority}
        />
        {errorPriority && <p className="error">{errorPriority}</p>}
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Escribe tu email"
          required
          value={email}
          onChange={validationEmail}
        />
        {errorEmail && <p className="error">{errorEmail}</p>}

        <button type="submit" disabled={hasErrors || isSending}>
          {isSending ? "Enviando..." : submissionError ? "Reintentar" : "Enviar"}
        </button>
      </form>

      {list.length === 0 && <p className="noData">No hay datos Guardados</p>}

       {submissionError && <p className="noData">{submissionError}</p>}

      {correctsend && <p className="correctSend">Formulario enviado correctamente</p>}

      {list.length > 0 && (
       <h1>Mis solicitudes</h1>
      )}

      {sortedList
          .map((data) => (
            <article key={data.id} className="listTitles">
              <h2 className="titleList">Titulo:  {data.title}</h2>
              <p className="dataList"><strong>Descripción:</strong>  {data.description}</p>
              <p className="dataList"><strong>Categoría:</strong>  {data.category}</p>
              <p className="dataList"><strong>Prioridad:</strong>  {data.priority}</p>
              <p className="dataList"><strong>Email:</strong>  {data.email}</p>
            </article>
          ))}
    </>
  );
}

export default App;
