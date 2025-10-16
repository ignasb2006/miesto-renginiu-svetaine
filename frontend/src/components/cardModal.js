import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import DefaultEvent from "../default_event.jpg";
import { useEffect, useState } from 'react';

function CardModal({show, setShow, theme, eventData, getEventTag, formatEventDate, isLoggedIn, likeEvent, fetchLikes, checkLiked, setShowErrorToast, setErrorToastMessage}) {
  const eventId = eventData.id
  const eventName = eventData.title || "Bevardis renginys";
  const eventDescription = eventData.description || "This is a description";
  const eventLocation = eventData.location || "Location";
  const eventImageSrc = eventData.imageSrc || DefaultEvent;
  const eventDate = eventData.date || "Date";
  const eventTag = eventData.tag || 0;

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleClose = () => setShow(false);

  useEffect(() => {
    fetchLikes(eventId, setLikes);
    if (isLoggedIn) checkLiked(eventId, setLiked);
  }, [eventId]);

  const handleLike = () => {
    if (!isLoggedIn) {
      setErrorToastMessage("Norėdami pamėgti įvykį, prisijunkite");
      setShowErrorToast(true);
      return;
    };
    likeEvent(eventId, setLikes, setLiked);
  };

  return (
    <Modal show={show} onHide={handleClose} data-bs-theme={theme ? "dark" : "light"}>
      <Modal.Header closeButton>
        <Modal.Title>{eventName}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className='h-100'>
          <img src={"http://localhost:5000/" + eventImageSrc} className="cardImage img-thumbnail object-fit-cover" alt="..."></img>
          <div className="star vstack mt-3" role='button'>
            <a className="link-warning fs-3 p-0"onClick={handleLike}><i className={"bi" + (liked ? " bi-star-fill" : " bi-star")}></i></a>
            <p className="text-warning text-center m-0 p-0">{likes}</p>
          </div>
          <div className="tagModal">
            <span class="badge text-bg-success">{getEventTag(eventTag)}</span>
          </div>
        </div>
        <p className='pt-3'>{eventDescription}</p>
        <p><i class="bi bi-pin-map"></i> {eventLocation}</p>
        <hr></hr>
        <p><i class="bi bi-calendar-event me-2"></i>{formatEventDate(eventDate)}</p>
      </Modal.Body>
    </Modal>
  );
}

export default CardModal;