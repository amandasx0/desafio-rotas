import { useEffect, useState } from "react";
import "./formVolunter.scss";

const FormVolunter = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!name.trim()) newErrors.name = "O nome é obrigatório.";
    if (!email.trim()) newErrors.email = "O email é obrigatório.";

    if (!phone.trim()) {
      newErrors.phone = "O telefone é obrigatório.";
    } else if (!/^\d+$/.test(phone)) {
      newErrors.phone = "O telefone deve conter apenas números.";
    }

    if (!message.trim())
      newErrors.message = "Escreva uma mensagem para continuar.";


    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    setTimeout(() => {
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");

      setSuccess(true);
      setLoading(false);
    }, 1200);
  };

  if (success) {
    return (
      <section className="Container-Form">
        <div className="Success-Box">
          <div className="Check-Icon">✓</div>
          <p>
            Cadastro realizado com sucesso. Entraremos em contato para mais
            informações.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="Container-Form">
      <form onSubmit={handleSubmit}>
        <h2>Inscrição para Voluntários</h2>

        <h4>Dados Pessoais</h4>

        <div className="Double-Field">
          <div>
            <input
              type="text"
              placeholder="Seu Nome *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="Error">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="Seu Email *"

              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p className="Error">{errors.email}</p>}
          </div>
        </div>

        <input
          type="text"
          placeholder="Seu Telefone *"
          className="Full"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        {errors.phone && <p className="Error">{errors.phone}</p>}

        <h4>Mensagem Adicional</h4>

        <textarea
          placeholder="Conte-nos porque você quer ser voluntário..."
          className="Full"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {errors.message && <p className="Error">{errors.message}</p>}

        <p className="Info-Text">Entraremos em contato para mais informações</p>

        <button type="submit" className="Send-Button" disabled={loading}>
          {loading ? "Enviando..." : "Enviar Inscrição"}
        </button>
      </form>
    </section>
  );
};

export default FormVolunter;
