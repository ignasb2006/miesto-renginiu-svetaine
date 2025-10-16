import { useState } from "react";
import DefaultEvent from "../default_event.jpg";
import { useEffect } from "react";

function Card({eventData, isLoggedIn, setcardModalEventData, setCardModal, getEventTag, formatEventDate, likeEvent, fetchLikes, checkLiked, setShowErrorToast, setErrorToastMessage}) {
    const eventId = eventData.id 
    const eventName = eventData.title || "Bevardis renginys";
    const eventLocation = eventData.location || "Location";
    const eventImageSrc = eventData.imageSrc || DefaultEvent;
    const eventDate = eventData.date || "Date";
    const eventTag = eventData.tag || 0;

    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);

    const showCardModal = () => {
        setcardModalEventData(eventData);
        setCardModal(true);
    }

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
        <div className="card mx-1 my-2" role="button">
            <div className="card-img-top h-50">
                <img src={"http://localhost:5000/" + eventImageSrc} className="cardImage" alt="..." onClick={showCardModal}></img>
                <div className="star vstack shadow-lg">
                    <a className="link-warning fs-3 p-0" onClick={handleLike}><i className={"bi" + (liked ? " bi-star-fill" : " bi-star")}></i></a>
                    <p className="text-warning text-center m-0 p-0">{likes}</p>
                </div>
                <div className="tag">
                    <span class="badge text-bg-success">{getEventTag(eventTag)}</span>
                </div>

            </div>
            
            <div className="card-body" onClick={showCardModal}>
                <a onClick={showCardModal} className="px-2 card-title text-decoration-none fs-5">{eventName}</a>
                <a onClick={showCardModal} className="card-text px-2 fw-light d-block w-100 text-decoration-none text-reset pb-4"><i class="bi bi-pin-map"></i> {eventLocation}</a>
                <hr></hr>
                <p className="px-2 pb-0 mb-0"><i class="bi bi-calendar-event me-2"></i>{formatEventDate(eventDate)}</p>
            </div>
        </div>
    )
}

export default Card;