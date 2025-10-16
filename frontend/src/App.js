import './App.css';
import Navbar from './components/navbar';
import Card from './components/card';
import { useState } from 'react';
import RegisterModal from './components/registerModal';
import LoginModal from "./components/loginModal";
import CardModal from "./components/cardModal";
import { useEffect } from 'react';
import { getEvents, getPendingEvents } from './services/getEvents';
import Toasts from './components/toasts';
import PublishModal from './components/publishModal';
import { jwtDecode } from "jwt-decode";
import AdminCard from "./components/adminCard";

function App() {
  const [showUnapprovedCards, setShowUnapprovedCards] = useState(false);
  // Modals
  const [registerModal, setRegisterModal] = useState(false);
  const [loginModal, setLoginModal] = useState(false);
  const [cardModal, setCardModal] = useState(false);
  const [cardModalEventData, setcardModalEventData] = useState([]);
  const [publishModal, setPublishModal] = useState(false);
  // Logged In
  const [isLoggedIn, setLoggedIn] = useState(false);
  const localTheme = JSON.parse(localStorage.getItem('theme')) || false
  const [theme,setTheme] = useState(localTheme);
  // Cards
  const [currentTag, setTag] = useState("0");
  const [cards, setCards] = useState([]);
  const [unapprovedCards, setUnapprovedCards] = useState([]);
  // Toasts
  const [showErrorToast,setShowErrorToast] = useState(false);
  const [showSuccessToast,setShowSuccessToast] = useState(false);
  const [errorToastMessage, setErrorToastMessage] = useState("");
  const [successToastMessage, setSuccessToastMessage] = useState("");

  const getRole = () => {
    if (isLoggedIn){
      const decoded = jwtDecode(localStorage.getItem("token") || sessionStorage.getItem("token"));
      return decoded.role;
    } else {
      return "not-logged-in";
    }
  }


  

  console.log(unapprovedCards);

  useEffect(() => {
    getEvents().then(setCards);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("token") || sessionStorage.getItem("token")){
      setLoggedIn(true);
    }
  }, false);

  useEffect(() => {
    getPendingEvents().then(setUnapprovedCards);
  }, []);

  const logOut = () => {
    if (localStorage.getItem("token")){
      localStorage.removeItem("token");
    } else if (sessionStorage.getItem("token")){
      sessionStorage.removeItem("token");
    }
    setLoggedIn(false);
  }

  const formatEventDate = (dateString) => {
    if (!dateString) return ""; // handle undefined/null
    const date = new Date(dateString);
    if (isNaN(date)) return ""; // handle invalid dates

    const formatter = new Intl.DateTimeFormat("lt-LT", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Europe/Vilnius",
    });

    return formatter.format(date);
  }



  const eventTags = [
    "Ekskurcijos",
    "Spektakliai",
    "Koncertai",
    "Parodos",
    "Iniciatyvos",
    "Mokymai",
    "Vaikams",
    "Vakarėliai",
    "Mugės",
    "Stand up",
    "Seminarai",
    "Kinas",
    "Dirbtuvės",
    "Sportas",
    "Festivaliai",
    "Gastronomija",
    "Užsakomi"
  ];

  const getEventTag = (tagNumber) => {
    return eventTags[tagNumber]
  }

  const changeTheme = (newValue) => {
      localStorage.setItem('theme',JSON.stringify(newValue));
      setTheme(newValue);
  };
  // Tag filtering
  const filteredCards = cards.filter((data) => {
    if (Number(currentTag) > 0){
      if (data.tag === Number(currentTag) - 1){
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  })

  const changeTag = (e) => {
    const newTag = e.target.value;
    setTag(newTag);
  }

  async function likeEvent(eventId, setLikes, setLiked) {
    try {
      const res = await fetch(`http://localhost:5000/api/likes/${eventId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setLikes(data.likes); 
        setLiked(true);
      } else {
        setErrorToastMessage(data.error);
        showErrorToast(true);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function fetchLikes(eventId, setLikes) {
    try {
      const res = await fetch(`http://localhost:5000/api/likes/${eventId}/count`);
      const data = await res.json();
      setLikes(data.likes);
    } catch (err) {
      console.error(err);
    }
  }

  async function checkLiked(eventId, setLiked) {
    try {
      const res = await fetch(`http://localhost:5000/api/likes/${eventId}/check`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      setLiked(data.liked);
    } catch (err) {
      console.error(err);
    }
  }

  let filteredUnapprovedCards = [];
  if (isLoggedIn && getRole() == "admin" && unapprovedCards.length > 0) {
    filteredUnapprovedCards = unapprovedCards.filter((data) => {
      if (Number(currentTag) > 0) {
        if (data.tag === Number(currentTag) - 1) {
          return true;
        } else {
          return false;
        }
      } else {
        return true;
      }
    })
  }



  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} theme={theme} changeTheme={changeTheme} setRegisterModal={setRegisterModal} setLoginModal={setLoginModal} setPublishModal={setPublishModal} logOut={logOut}></Navbar>
      <div className='heroImage shadow-lg d-flex align-items-center flex-column' data-bs-theme={theme ? "dark" : "light"}>
        <h1 className='heroBanner text-light align-middle text-center w-100 font-monospace mt-3'>Viskas, kas vyksta lietuvoj.</h1>
        <div className='filterSelector bg-body-tertiary shadow-lg border border-light-subtle rounded d-flex justify-content-around'>
          <select class="form-select w-50 ms-0" aria-label="Renginio tipas" defaultValue="0" onChange={changeTag}>
            <option value="0">Visi</option>
            {eventTags.map((tag,index) => (
              <option key={tag} value={(index + 1).toString()}>{tag}</option>
            ))}
          </select>
          {getRole() == "admin" && <div className={"form-check"} data-bs-theme={theme ? "dark" : "light"}>
            <input class="form-check-input" type="checkbox" id="checkDefault" onChange={(e) => setShowUnapprovedCards(e.target.checked)}></input>
            <label class="form-check-label text-light-emphasis" for="checkDefault">
              Rodyti nepatvirtintus renginius
            </label>
          </div>}
        </div>
      </div>
      <div className="w-100 min-vh-100 bg-body-tertiary" data-bs-theme={theme ? "dark" : "light"}>
        <div className='container bg-body-tertiary pt-3' data-bs-theme={theme ? "dark" : "light"}>
          <hr className='border-3 border-light-emphasis'></hr>
          <div className='container d-flex flex-wrap justify-content-between'>
            {!showUnapprovedCards && filteredCards.map((eventData) => (
                <Card key={eventData.id} eventData={eventData} isLoggedIn={isLoggedIn} setcardModalEventData={setcardModalEventData} setCardModal={setCardModal} getEventTag={getEventTag} formatEventDate={formatEventDate} likeEvent={likeEvent} fetchLikes={fetchLikes} checkLiked={checkLiked} setShowErrorToast={setShowErrorToast} setErrorToastMessage={setErrorToastMessage}></Card>
            ))}
            {showUnapprovedCards && filteredUnapprovedCards.map((eventData) => (
                <AdminCard key={eventData.id} eventData={eventData} isLoggedIn={isLoggedIn} getEventTag={getEventTag} formatEventDate={formatEventDate} setUnapprovedCards={setUnapprovedCards}></AdminCard>
            ))}
          </div>
        </div>
      </div>
      <RegisterModal show={registerModal} setShow={setRegisterModal} setLoginShow={setLoginModal} theme={theme} setLoggedIn={setLoggedIn} setErrorToastMessage={setErrorToastMessage} setSuccessToastMessage={setSuccessToastMessage} setShowErrorToast={setShowErrorToast} setShowSuccessToast={setShowSuccessToast}></RegisterModal>
      <LoginModal show={loginModal} setShow={setLoginModal} setRegisterShow={setRegisterModal} theme={theme} setLoggedIn={setLoggedIn} setErrorToastMessage={setErrorToastMessage} setSuccessToastMessage={setSuccessToastMessage} setShowErrorToast={setShowErrorToast} setShowSuccessToast={setShowSuccessToast}></LoginModal>
      <CardModal show={cardModal} setShow={setCardModal} theme={theme} eventData={cardModalEventData} getEventTag={getEventTag} formatEventDate={formatEventDate} isLoggedIn={isLoggedIn} likeEvent={likeEvent} fetchLikes={fetchLikes} checkLiked={checkLiked} setShowErrorToast={setShowErrorToast} setErrorToastMessage={setErrorToastMessage}></CardModal>
      <PublishModal show={publishModal} setShow={setPublishModal} theme={theme} eventTags={eventTags} setErrorToastMessage={setErrorToastMessage} setSuccessToastMessage={setSuccessToastMessage} setShowErrorToast={setShowErrorToast} setShowSuccessToast={setShowSuccessToast}></PublishModal>
      <Toasts theme={theme} showErrorToast={showErrorToast} setShowErrorToast={setShowErrorToast} showSuccessToast={showSuccessToast} setShowSuccessToast={setShowSuccessToast} errorToastMessage={errorToastMessage} successToastMessage={successToastMessage}></Toasts>
    </div>
  );
}

export default App;
