## Descripción del proyecto

El objetivo era montar una pequeña aplicación para gestionar solicitudes. Tenía que hacer un formulario que validara los datos antes de enviarlos y que todo se guardara en una base de datos en la nube para que no se perdieran los datos al refrescar la página.


## Qué he implementado

* Formulario con validaciones: He usado useState para controlar lo que escribe el usuario. Cada campo comprueba cosas como que el título no sea muy corto o que el email tenga el formato correcto. Si algo está mal, sale un aviso en rojo y el botón de enviar se bloquea.

* Conexión con Supabase: He configurado una tabla en Supabase para guardar las solicitudes. Uso una función async para enviar los datos y otra para traerlos nada más cargar la aplicación con useEffect.

* Uso un booleano para cambiar el texto del botón a "Enviando..." y que el usuario no haga doble clic por error.

* Comprobación de si en el envio ha salido con exito e informar al usuario y limpiar el formulario.

* Informar al usuario si no se ha podido enviar los datos y permitirle que lo intente de nuevo.

* Mostramos el listado de las solicitudes en orden descendiente por la fecha de solicitud.

* He implementado la interfaz Data, para un aplicación más robusta y no poder equivocarme en el nombre de los datos, y de que tipo son esos datos tambien.


## Herramientas usadas:

* React(Vite)

* Typescript

* Subabase (base de datos postgreSQL)

* CSS


## Enlace al video 
**[Ver vídeo de demostración](https://everisgroup-my.sharepoint.com/:v:/g/personal/aleonvil_emeal_nttdata_com/IQAYvY-_Hx8sRIVNLPYq4whOAVUeX8cO8lgByIKJ8WVuxgo?e=sdXcr1)**

