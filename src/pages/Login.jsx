import "./Login.css";
import facebookIcon from "../assets/icons/facebook.svg";
import googleIcon from "../assets/icons/google.svg";
import appleIcon from "../assets/icons/apple.svg";
import { useNavigate } from "react-router-dom";


function Login() {
    const navigate = useNavigate();
    return (
        <div className="login-container">
        <div className="login-card">

            {/* Header */}
            <div className="login-header">
            <h2>¡Inicia sesión!</h2>
            </div>

            {/* Tabs */}
            <div className="login-tabs">
            <button className="active">Iniciar sesión</button>
            <button>Registrarse</button>
            </div>

            {/* Inputs */}
            <div className="login-form">
            <input type="email" placeholder="Correo electrónico" />
            
            <div className="password-container">
                <input type="password" placeholder="Contraseña" />
                <span className="eye">👁</span>
            </div>

            <p className="forgot">¿Olvidaste tu contraseña?</p>

            <button className="btn-login" onClick={() => navigate("/home2")}>
                Ingresar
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