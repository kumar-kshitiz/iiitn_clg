import React from 'react';
import { useEffect, useRef, useState } from "react";
import "../styles/home.css";


const Activity = () => {
    return (
        <div className="w-full shadow-lg text-center bg-gray-900 text-white p-6">
          <div className="w-full">
            <div className="w-full flex justify-center">
              <img src="assets/image 40.png" alt="IIIT Nagpur" className="w-full max-w-md rounded-lg" />
            </div>
            <div className="container">
              <h1 className="text-orange-500 text-3xl font-bold mb-2">IIIT Nagpur Student Activities</h1>
              <h2 className="text-lg mb-4">Encouraging Growth in All Areas of Interest</h2>
              <div className="flex flex-wrap justify-center gap-5 mt-5 pb-10 border-b-2 border-orange-500 mx-5">
                {[
                  { img: "assets/technical.jpg", title: "Technical Events", desc: "Students participate in hackathons, coding contests, and tech fests." },
                  { img: "assets/workshop.jpg", title: "Workshops", desc: "Hands-on learning sessions in AI, ML, robotics, and more." },
                  { img: "assets/social.jpg", title: "Social Outreach", desc: "Engaging in community service and awareness campaigns." },
                  { img: "assets/sports.jpg", title: "Sports", desc: "Encouraging physical fitness through inter-college tournaments." },
                  { img: "assets/cleanliness.jpg", title: "Swachh Bharat", desc: "Participation in cleanliness drives to promote hygiene and sustainability." },
                  { img: "assets/entrepreneurship.jpg", title: "Entrepreneurship", desc: "Start-up incubation, business idea pitching, and mentoring." },
                  { img: "assets/internship.jpg", title: "Internships", desc: "Opportunities to work with reputed companies for practical exposure." }
                ].map((activity, index) => (
                  <div key={index} className="bg-gray-800 p-4 w-72 text-center rounded-lg">
                    <img src={activity.img} alt={activity.title} className="w-full h-48 object-cover rounded-lg" />
                    <h3 className="text-xl font-semibold mt-3">{activity.title}</h3>
                    <p className="text-sm mt-2">{activity.desc}</p>
                  </div>
                ))}
              </div>
    
              <div className="mt-8">
                <h2 className="text-2xl font-bold">Fests</h2>
                <div className="flex flex-wrap justify-center gap-5 mt-5">
                  {[
                    {
                      title: "TANTRAFIESTA",
                      subtitle: "Technical Fest",
                      points: [
                        "Innovate. Compete. Excel.",
                        "Exciting Competitions & Hackathons",
                        "Workshops & Tech Talks",
                        "Project Exhibitions & Start-up Pitches",
                        "Networking & Collaborations",
                        "Fun & Entertainment"
                      ]
                    },
                    {
                      title: "ABHIVYAKTI",
                      subtitle: "Cultural Fest",
                      points: [
                        "Dance, Music & Drama Performances",
                        "Fashion Show & Traditional Attire Showcase",
                        "Art, Photography & Craft Exhibitions",
                        "Fun Games, Quizzes & Open Mic",
                        "Food & Cultural Stalls",
                        "Celebrity Appearances & Special Acts"
                      ]
                    },
                    {
                      title: "KSHITIZ",
                      subtitle: "Sports Fest",
                      points: [
                        "Thrilling Matches & Tournaments",
                        "Athletics & Track Events",
                        "Fun & Recreational Games",
                        "Fitness Challenges & Obstacle Courses",
                        "Esports Competitions",
                        "Victory Ceremonies & Prize Distributions"
                      ]
                    }
                  ].map((fest, index) => (
                    <div key={index} className="bg-gray-800 p-5 w-80 text-center rounded-lg">
                      <h3 className="text-xl font-bold">{fest.title}</h3>
                      <h5 className="text-lg text-orange-400">{fest.subtitle}</h5>
                      <ul className="text-left mt-3 space-y-2">
                        {fest.points.map((point, idx) => (
                          <li key={idx} className="flex items-start">🔹 {point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  };
  
  export default Activity;