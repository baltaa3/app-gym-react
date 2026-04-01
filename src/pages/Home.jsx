import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <button style={styles.button} onClick={() => navigate("/login")}>
        Iniciar
      </button>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#0b1f3a", // azul oscuro
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    padding: "15px 30px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#1e90ff",
    color: "white",
  },
};

export default Home;