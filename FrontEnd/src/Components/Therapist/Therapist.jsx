import React from "react";
import "./therapist.css";
import doc1 from "../../assets/images/doc 1.jpg";
import doc2 from "../../assets/images/doc 2.jpg";
import doc3 from "../../assets/images/doc 3.jpg";

export default function WeSafeHome() {
  const therapists = [
    {
      id: 1,
      name: "Dr. Sarbesh Adhikari",
      specialty: "Anxiety & Depression",
      image: doc1,
    },
    {
      id: 2,
      name: "Dr. Swikrity A.C.",
      specialty: "Trauma & PTSD",
      image: doc2,
    },
    {
      id: 3,
      name: "Dr. Sabin Ghimire",
      specialty: "Family Therapy",
      image: doc3,
    },
    {
      id: 4,
      name: "Dr. Sabacj Ghimire",
      specialty: "Family Therapy",
      image: doc1,
    },
    {
      id: 5,
      name: "Dr. Sabin Ghimire",
      specialty: "Family Therapy",
      image: doc2,
    },
    {
      id: 6,
      name: "Dr. Sabin Ghimire",
      specialty: "Family Therapy",
      image: doc3,
    },
    
    

    
    
  ];

  return (
    <div>
      <div className="therapist">
        <h1>Available Therapists</h1>
        <div className="headline">
            <p>Connect with our experienced therapists for personalized mental health support. Book your session today and take the first step towards well-being.</p>

        </div>

        <div className="container">
          {therapists.map((therapist) => (
            <div className="card" key={therapist.id}>
              <div className="box">
                <img src={therapist.image} alt={therapist.name} />
              </div>


              <div className="card-content">
                <h3 className="name">{therapist.name}</h3>
                <p className="specialty">{therapist.specialty}</p>

                <button className="btn">Book Session</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
