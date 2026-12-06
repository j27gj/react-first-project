import React from "react";
import starEmpty from '../assets/star-empty.png';
import startFilled from '../assets/star-filled.png';
import avatar from '../assets/user.png';

export default function NameCard() {

     const [contact, setContact] = React.useState({
        firstName: "John",
        lastName: "Doe",
        phone: "+1 (212) 555-1212",
        email: "itsmyrealname@example.com",
        isFavorite: false
    })
    function toggleFavorite() {
        setContact(prevContact => { 
            return {
            ...prevContact,
            isFavorite: !prevContact.isFavorite
        }})
    }
       return (
        <article className="card">
                <img
                    src={avatar}
                    className="avatar"
                    alt="User profile picture of John Doe"
                />
                <div className="info">
                    <button
                        onClick={toggleFavorite}
                        aria-pressed={false}
                        className="favorite-button"
                    >
                        <img
                            src={contact.isFavorite ? startFilled : starEmpty}
                            alt="empty star icon"
                            className="favorite"
                        />
                    </button>
                    <h2 className="name">
                        {contact.firstName} {contact.lastName}
                    </h2>
                    <p className="contact">{contact.phone}</p>
                    <p className="contact">{contact.email}</p>
                </div>

            </article>
    );
}