
import './style.css'

function Home() {
  

  return (
    <>
      <div className="container">
        <form >
          <h1>Cadastro de Usuarios</h1>
          <input  placeholder='Nome' name='nome' type='text' />
          <input placeholder='Idade' name='idade' type='number' />
          <input  placeholder = 'E-mail' name='email' type='email'/>
          <button type='button'>Cadastrar</button>
        </form>
      </div>
     
      <button>
        <img />
      </button>
    </>
  )
}

export default Home
