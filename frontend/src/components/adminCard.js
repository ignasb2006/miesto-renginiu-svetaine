import { useState } from "react";
import DefaultEvent from "../default_event.jpg";
import { useEffect } from "react";
import { approveEvent, rejectEvent } from "../services/getEvents";

function AdminCard({eventData, isLoggedIn, getEventTag, formatEventDate, setUnapprovedCards}) {
    const eventId = eventData.id 
    const eventName = eventData.title || "Bevardis renginys";
    const eventLocation = eventData.location || "Location";
    const eventImageSrc = eventData.imageSrc || DefaultEvent;
    const eventDate = eventData.date || "Date";
    const eventTag = eventData.tag || 0;


    return (
        <div className="card mx-1 my-2" role="button">
            <div className="card-img-top h-50">
                <img src={"http://localhost:5000/" + eventImageSrc} className="cardImage" alt="..." ></img>
                <div className="tag">
                    <span class="badge text-bg-success">{getEventTag(eventTag)}</span>
                </div>

            </div>
            
            <div className="card-body">
                <a className="px-2 card-title text-decoration-none fs-5">{eventName}</a>
                <a className="card-text px-2 fw-light d-block w-100 text-decoration-none text-reset pb-4"><i class="bi bi-pin-map"></i> {eventLocation}</a>
                <hr></hr>
                <p className="px-2 pb-0 mb-0"><i class="bi bi-calendar-event me-2"></i>{formatEventDate(eventDate)}</p>
                <hr></hr>
                <div className="hstack">
                    <button type="button" class="btn me-3 btn-danger"
                        onClick={() =>
                            rejectEvent(eventId).then(() => {
                                setUnapprovedCards(prev => prev.filter(e => e.id !== eventId));
                            })
                        }>Ištrinti</button>
                    <button type="button" class="btn ms-3 btn-success"
                        onClick={() =>
                            approveEvent(eventId).then(() => {
                                setUnapprovedCards(prev => prev.filter(e => e.id !== eventId));
                            })
                        }>Patvirtinti</button>
                </div>
            </div>
        </div>
    )
}

export default AdminCard;