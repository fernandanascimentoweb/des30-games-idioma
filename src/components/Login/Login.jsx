import React, { useState } from 'react'
import './login.css'


const Login = () => {

  const [isLogin, setIsLogin] = useState(true);

  // botao voltar
  const handleBack = () => {
    window.history.back();  
  }


  return (
    <div className='login-container'>

            {/* Botão de voltar */}
      

      <div login-box>
        
        <div className='pulo'>
          <h2>{isLogin ? "Entrar" : "Criar Conta"}</h2>
            <i class="fa-regular fa-rectangle-xmark back-btn" onClick={handleBack} ></i>
        </div>
        
        {/* email */}
        <input type="email" placeholder='Seu e-mail' className='login-input' />

        {/* senha */}
        <input type="password" placeholder='Sua senha' className='login-input' />

        <button className='login-btn'>
          {isLogin ? "Entrar" : "Cadastrar"}
        </button>

        {/* alterar */}
        <p className='toggle-text'>
          {isLogin ? "Não tem conta?" : "Já tem conta?"}
          <span onClick={()=> setIsLogin(!isLogin)} >
            {isLogin ? "Cadastre-se" : "Entrar"}
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login