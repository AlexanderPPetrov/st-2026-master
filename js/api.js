export async function getUsers() {

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
        if(response.ok) {
            const data = await response.json()
            return data   
        }
      throw new Error("Something went wrong")
    } catch(e) {
      throw e
    }

    /*
        Promises example
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(json => console.log(json))
        .catch((error) => console.log(error))
        .finally(() => {
            console.log('Request finished')
        }) 
    */
}