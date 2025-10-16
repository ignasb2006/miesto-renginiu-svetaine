import Modal from 'react-bootstrap/Modal';
import { register,
  validateEmailInput,
  validatePasswordInput, 
} from "../services/auth";
import { useState } from 'react';

function RegisterModal({show, setShow, setLoginShow, theme, setLoggedIn, setErrorToastMessage, setSuccessToastMessage, setShowErrorToast, setShowSuccessToast}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [passwordValid, setPasswordValid] = useState(false);

  const handleClose = () => setShow(false);

  const swap = () => {
    setLoginShow(true);
    setShow(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await register(email, password);

    if (res.error) {setErrorToastMessage(res.error); setShowErrorToast(true)}
    else if (res.message) {setShow(false); setLoggedIn(true); setSuccessToastMessage("Sekmingai prisiregistravote!"); setShowSuccessToast(true)};
  }

  async function handleEmailChange(e) {
    const value = e.target.value;
    setEmail(value);


    if (!value) return;
    const res = await validateEmailInput(value);
    if (res) setEmailValid(res.valid);
  }

  async function handlePasswordChange(e) {
    const value = e.target.value;
    setPassword(value);


    if (!value) return;
    const res = await validatePasswordInput(value);
    if (res) setPasswordValid(res.valid);
  }

  return (
    <Modal show={show} onHide={handleClose} data-bs-theme={theme ? "dark" : "light"}>
      <Modal.Header closeButton>
        <Modal.Title>Registracija</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label">Elektroninis paštas</label>
            <input type="email" className={email.length > 0 ? (emailValid ? 'is-valid form-control' : 'is-invalid form-control') : "form-control"} id="exampleInputEmail1" aria-describedby="emailHelp" onChange={handleEmailChange}></input>
            <div class="invalid-feedback">
              Neteisingai įvestas pašto adresas.
            </div>
          </div>
          <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label">Slaptažodis</label>
            <input type="password" className={password.length > 0 ? (passwordValid ? 'is-valid form-control' : 'is-invalid form-control') : "form-control"} id="exampleInputPassword1" onChange={handlePasswordChange}></input>
            <div class="invalid-feedback">
              Slaptažodis turi būti sudarytas iš bent 8 simbolių ir apimti didžiąsias, mažąsias raides, skaičius ir specialiuosius simbolius.
            </div>
          </div>
          <div class="mb-3">
            <a className="link-primary" onClick={swap}>Prisijungti</a>
          </div>
          <button type="submit" class="btn btn-primary">Registruotis</button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default RegisterModal;