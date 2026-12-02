
import { useState } from "react";

function Matching() {
    const [index, setIndex] = useState(0);

    const riders = [
        {
            name: "Alex",
            age: 23,
            sport: "Snowboarding",
            skill: "Intermediate",
            mountain: "Bridger Bowl"
        },
        {
            name: "Sam",
            age: 21,
            sport: "Skiing",
            skill: "Advanced",
            mountain: "Big Sky"
        },
        {
            name: "Taylor",
            age: 22,
            sport: "Snowboarding",
            skill: "Beginner",
            mountain: "Bridger Bowl"
        }
    ];

    function nextRider() {
        setIndex((index + 1) % riders.length);
    }

    return (
        <div className="matching">
            <h1>Find a Riding Partner</h1>

            <div className="rider-card">
                <h2>{riders[index].name}, {riders[index].age}</h2>

                <p>{riders[index].sport}</p>
                <p>{riders[index].skill}</p>
                <p>{riders[index].mountain}</p>

                <button onClick={nextRider}>Pass</button>
                <button onClick={nextRider}>Match</button>
            </div>
        </div>
    );
}

export default Matching;
