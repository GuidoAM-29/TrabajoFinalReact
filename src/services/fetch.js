async function postData(endpoint, obj) {
  try {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });

    const respuesta = await peticion.json();
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    
  }
}
async function getData(endpoint) {
  try {
    const peticion = await fetch(`http://localhost:3001/${endpoint}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      }
    });

    const respuesta = await peticion.json();
    
    return respuesta;
  } catch (error) {
    console.error(error);
  }
}

async function updateData(endpoint, id, obj) {
  try {
    const peticion = await fetch(`http://localhost:3001/${endpoint}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });

    const respuesta = await peticion.json();
    console.log(respuesta);
    return respuesta;
  } catch (error) {
    console.error(error);
  }
}

export { postData, getData, updateData };
