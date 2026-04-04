import "./Login.css";
import facebookIcon from "../assets/icons/facebook.svg";
import googleIcon from "../assets/icons/google.svg";
import appleIcon from "../assets/icons/apple.svg";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Login() {
    const navigate = useNavigate();
    const [isRegister, setIsRegister] = useState(false);
    return (
        <div className="login-container">
        <div className="login-card">

            {/* Header */}
            <div className="login-header">
            <h2>{isRegister ? "¡Regístrate!" : "¡Inicia sesión!"}</h2>
            </div>

            {/* Tabs */}
        <div className="login-tabs">
            <button 
                className={!isRegister ? "active" : ""}
                onClick={() => setIsRegister(false)}
            >
                Iniciar sesión
            </button>

            <button 
                className={isRegister ? "active" : ""}
                onClick={() => setIsRegister(true)}
            >
                Registrarse
            </button>
        </div>

            {/* Inputs */}
            <div className="login-form">
            {isRegister && (
                <input type="text" placeholder="Nombre completo" />
            )}

            <input type="email" placeholder="Correo electrón    ico" />

            <div className="password-container">
                <input type="password" placeholder="Contraseña" />
                <span className="eye">👁</span>
            </div>

            {isRegister && (
                <div className="password-container">
                    <input type="password" placeholder="Confirmar contraseña" />
                    <span className="eye">👁</span>
                </div>
            )}

            {!isRegister && (
                <p className="forgot">¿Olvidaste tu contraseña?</p>
            )}

            <button 
                className="btn-login"
                onClick={() => !isRegister && navigate("/home2")}
            >
                {isRegister ? "Registrar" : "Ingresar"}
            </button>   
            </div>

            {/* Divider */}
            <div className="divider">
            <span></span>
            <p>O ingresa con</p>
            <span></span>
            </div>

            {/* Social */}
            <div className="social-login">
                <button>
                    <img src={facebookIcon} alt="Facebook" />
                </button>
                <button>
                    <img src={googleIcon} alt="Google" />
                </button>
                <button>
                    <img src={appleIcon} alt="Apple" />
                </button>
            </div>


            {/* Footer */}
            <p className="footer">
            ¿No tienes cuenta? <span>Regístrate</span>
            </p>

        </div>
        </div>
        );
    }

export default Login;

