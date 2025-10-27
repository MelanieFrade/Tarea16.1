let contenedorChuck = document.getElementById("contenedor-chuck");
let URL = "https://api.chucknorris.io/jokes/random";

fetch(URL)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Hubo un error!");
    }
    return response.json();
  })
  .then((infoChuck) => {
    let chuck = infoChuck;
    console.log(chuck);
    contenedorChuck.innerHTML = `
    <div>
      <h3>Random data:</h3>
      <p>${chuck.value}</p>
      <img src="${chuck.icon_url}"/>
    </div>
    `;
  })
  .catch((error) => {
    contenedorChuck.innerHTML = `
    <div class="alert alert-danger" role="alert">
      Error al cargar los datos: ${error.message}
    </div>`;
  });
