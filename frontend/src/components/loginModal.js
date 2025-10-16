import Modal from 'react-bootstrap/Modal';
import { login } from "../services/auth";
import { useState } from 'react';

function LoginModal({show, setShow, setRegisterShow, theme, setLoggedIn, setErrorToastMessage, setSuccessToastMessage, setShowErrorToast, setShowSuccessToast}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await login(email, password, remember);

    if (res.error) {
      setErrorToastMessage(res.error);
      setShowErrorToast(true);
    } else if (res.token) {
      setLoggedIn(true);
      setShow(false);
      setSuccessToastMessage("Sekmingai prisijungetė!");
      setShowSuccessToast(true);
    }
  }

  const handleClose = () => setShow(false);

  const swap = () => {
    setRegisterShow(true);
    setShow(false);
  }

  return (
    <Modal show={show} onHide={handleClose} data-bs-theme={theme ? "dark" : "light"}>
      <Modal.Header closeButton>
        <Modal.Title>Prisijungimas</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label">Elektroninis paštas</label>
            <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e) => setEmail(e.target.value)}></input>
          </div>
          <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label">Slaptažodis</label>
            <input type="password" class="form-control" id="exampleInputPassword1" onChange={(e) => setPassword(e.target.value)}></input>
          </div>
          <div class="mb-3 form-check">
            <input type="checkbox" class="form-check-input" id="exampleCheck1" onChange={(e) => setRemember(e.target.checked)}></input>
            <label class="form-check-label" for="exampleCheck1">Likti prisijungus</label>
          </div>
          <div class="mb-3">
            <a className="link-primary" onClick={swap}>Registruotis</a>
          </div>
          <button type="submit" class="btn btn-primary">Prisijungti</button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default LoginModal;