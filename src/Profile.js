import React from "react";
import "./styles/Profile.css"



function Profile({ setPage }) {
    return (
        <div className="profile">
            <h1>My Profile</h1>
            <div id ="profile_holder">
                <div class="box">
                    <img src="images/Gerald.png" alt="your face" id="profile_picture"></img>
                </div>
                <div class="box" id="profile_right_items">
                    <p>
                        Name        : Gerald Johnson <br></br>
                        Age         : 26             <br></br>
                        Pronouns    : He/Him     <br></br>
                        Skill Level : intermediate <br></br>
                    </p>

                    <label for="ski_check">Ski</label>
                    <input type="checkbox" id="ski_check" name="ski_check" value="ski" checked></input><br></br>
                    <label for="snowboard_check">Snowbaord</label>
                    <input type="checkbox" id="snowboard_check" name="snowboard_check" value="snowboard"></input>

                </div>
                
                <div id="aboutMe" class="box">
                    <h2>About Me</h2>
                    <p>I’m Gerald, a 26-year-old intermediate skier looking for reliable slope buddies 
                        to hit the mountain with on my days off. Since I work full time, I try to make 
                        the most of every free weekend or day off I get on the snow. I much prefer skiing 
                        with a partner or small group rather than going solo—it's safer, more fun, and great 
                        for keeping the energy up on the lifts. I’m most comfortable cruising blue runs and 
                        occasionally dipping into manageable blacks, so I’d love to team up with folks around 
                        an intermediate pace where nobody feels rushed or held back. Before we meet at the base, 
                        I’m always down to chat briefly about our game plan, safety, and which runs we want to tackle.
                    </p>
                </div>

            </div>
            

            <button onClick={() => setPage(1)}>
                Save Profile
            </button>

            <button onClick={() => setPage(0)}>
                Logout
            </button>
        </div>
    );
}

export default Profile;
