import topImage from '../assets/DSC_2263.JPG'
import './card.css';
import React from 'react';
import NameCard from './namecard-component';

function Card({ name } = props) {
    let [count, updateCount] = React.useState(10);
    function clickFunction(name) {
        console.log("clicked", name);
    }

    function incrementCount() {
        // set state using callback to get prev value of count and increment it by 1
        updateCount(prevCount => prevCount + 1);
    }
    function decrementCount() {
        updateCount(count - 1)
    }
    function resetCount() {
        updateCount(0);
    }


    const allFavoriteThings = ["oceans", "forests", "mountains"];
    const [myFavoriteThings, setMyFavoriteThings] = React.useState(allFavoriteThings);
    const thingsElements = myFavoriteThings.map(thing => <p key={thing}>{thing}</p>);
    function addFavourite() {
        setMyFavoriteThings(prevs => [...prevs, 'lakes']);
    }
    return (
        <div className="card cardMargin" style={{ width: "18rem" }}>
            <img src={topImage} className="card-img-top headerImage" alt="image" />
            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <a href="#" className="btn btn-primary">Go somewhere</a>
            </div>
            <button onClick={() => clickFunction(name)}>Click me</button>
            <button onClick={incrementCount}>Increment Count</button>
            <button onClick={decrementCount}>Decrement Count</button>
            <button onClick={resetCount}>Reset Count</button>
            <div>Count here {count}</div>
            <div>{thingsElements}</div>
            <button onClick={addFavourite}>Add Favourite</button>
            <NameCard />  
        </div>


    )
}

export default Card;