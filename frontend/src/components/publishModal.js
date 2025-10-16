import Modal from 'react-bootstrap/Modal';
import { useState } from 'react';

function PublishModal({show, setShow, theme, eventTags, setErrorToastMessage, setSuccessToastMessage, setShowErrorToast, setShowSuccessToast}) {
  const handleClose = () => setShow(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    tag: "0",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorToastMessage("");
    setSuccessToastMessage("");
    
    const token = localStorage.getItem("token") || sessionStorage.getItem("token"); // from login
    if (!token) {
      setErrorToastMessage("Prašome prisijungtį kad paskelbtumė renginį.")
      setShowErrorToast(true);
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    console.log(formData);

    const res = await fetch("http://localhost:5000/api/events/publish", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    const data = await res.json();
    if (data.error){
      setErrorToastMessage(data.error);
      setShowErrorToast(true);
    } else {
      setSuccessToastMessage(data.message);
      setShowSuccessToast(true);
    }
  };


  return (
    <Modal show={show} onHide={handleClose} data-bs-theme={theme ? "dark" : "light"}>
      <Modal.Header closeButton>
        <Modal.Title>Paskelbk renginį</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          <div class="mb-3">
            <label for="eventTitle" class="form-label">Renginio pavadinimas</label>
            <input type="text" name='title' class="form-control" id="eventTitle" onChange={handleChange}></input>
          </div>
          <div class="mb-3">
            <label for="eventDescription" class="form-label">Renginio aprašas</label>
            <textarea class="form-control" name='description' id="eventDescription" rows="3" onChange={handleChange}></textarea>
          </div>
          <div class="mb-3">
            <label for="eventAddress" class="form-label">Renginio adresas</label>
            <input type="text" name='location' class="form-control" id="eventAddress" onChange={handleChange}></input>
          </div>
          <div class="mb-3">
            <label for="eventDate" class="form-label">Renginio data</label>
            <input type="datetime-local" name='date' class="form-control" id="eventDate" onChange={handleChange}></input>
          </div>
          <div class="mb-3">
            <label for="eventImage" class="form-label">Renginio nuotrauka</label>
            <input type="file" name='image' accept="image/*" class="form-control" id="eventImage" onChange={handleFileChange}></input>
          </div>
          <div class="mb-3">
            <label for="eventTag" class="form-label">Renginio tipas</label>
            <select class="form-select w-50 ms-0" name='tag' aria-label="Renginio tipas" defaultValue="0" onChange={handleChange}>
              {eventTags.map((tag, index) => (
                <option key={tag + "-publish"} value={(index).toString()}>{tag}</option>
              ))}
            </select>
          </div>
          <button type="submit" class="btn btn-primary">Skelbti</button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default PublishModal;