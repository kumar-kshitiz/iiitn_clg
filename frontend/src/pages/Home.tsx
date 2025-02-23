import React from 'react';
import { useEffect, useRef, useState } from "react";
// import Image from 'next/image';
import "../styles/home.css";

 

const Home: React.FC = () =>{
    const keypoints = [
        {
          imgSrc: "/images/deal.png",
          title: "INDUSTRY ACADEMIA COLLABORATION",
          points: [
            "Tie up with Tata Consultancy Services Ltd as Industry Partner.",
            "MoU with ESIEE (École Supérieure d'Ingénieurs en Électrotechnique et Électronique) Paris- Graduate School of Engineering, based in France for exchange programmes."
          ]
        },
        {
          imgSrc: "./images/artificial-intelligence.png",
          title: "FUTURE FACING SCHOLARSHIPS AND TEACHING",
          points: [
            "Unlock your potential with our exclusive scholarship opportunities—empowering bright minds for a brighter future!",
            "IIIT Nagpur proudly collaborates with AI for Maharashtra, empowering innovation and future-ready skills!"
          ]
        }
      ];
    const newsData = [
        {
          title: "Heading 1",
          description: "Rabinbach joined Princeton’s faculty in 1996 and transferred to emeritus status in 2019. He served as director of the Humanities Council’s Program in European Cultural Studies from 1998 to 2008.",
          imgSrc: "/images/news.jpg"
        },
        {
          title: "Heading 2",
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
          imgSrc: "/images/news.jpg"
        },
        {
          title: "Heading 3",
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
          imgSrc: "/images/news.jpg"
        }
      ];
      
      const cardData = [
        {
          title: "AMD",
          description:
            "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laborum id molestiae adipisci necessitatibus et, dolor labore ipsum quam distinctio nostrum quo sunt quos in iusto vitae saepe assumenda odit possimus!",
          image: "Group 117.png",
          owner: "Markfortez, enventa user",
        },
        // Add more cards as needed
      ];
      const events = [
        {
          date: "14 Feb",
          title: "Valentine Day",
          location: "Near Shortcut way"
        },
        {
          date: "28 Feb",
          title: "AI Workshop",
          location: "Academic block, Seminar Hall"
        },
        {
          date: "22 March",
          title: "Game Dev Speech",
          location: "Academic block, Seminar Hall"
        }

      ];

    const cards = Array(8).fill({
        title: "AMD",
        text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laborum id molestiae adipisci necessitatibus et, dolor labore ipsum quam distinctio nostrum quo sunt quos in iusto vitae saepe assumenda odit possimus!",
        imgSrc: "/images/Group 117.png",
        owner: "Markfortez, enventa user"
      });

      
    
      const festData = [
        {
          name: 'TANTRAFIESTA',
          type: 'Technical Fest',
          details: [
            'Innovate. Compete. Excel.',
            'Exciting Competitions & Hackathons',
            'Workshops & Tech Talks',
            'Project Exhibitions & Start-up Pitches',
            'Networking & Collaborations',
            'Fun & Entertainment'
          ]
        },
        {
          name: 'ABHIVYAKTI',
          type: 'Cultural Fest',
          details: [
            'Dance, Music & Drama Performances',
            'Fashion Show & Traditional Attire Showcase',
            'Art, Photography & Craft Exhibitions',
            'Fun Games, Quizzes & Open Mic',
            'Food & Cultural Stalls',
            'Celebrity Appearances & Special Acts'
          ]
        },
        {
          name: 'KSHITIJ',
          type: 'Sports Fest',
          details: [
            'Thrilling Matches & Tournaments',
            'Athletics & Track Events',
            'Fun & Recreational Games',
            'Fitness Challenges & Obstacle Courses',
            'Team Bonding Activities & Esports Competitions',
            'Victory Ceremonies & Prize Distributions'
          ]
        }
      ];
    

    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
    
        const startScrolling = () => {
            if (scrollRef.current) {
                if (!isPaused) {
                    scrollRef.current.scrollLeft += 1;
    
                    // Reset scroll position when reaching the end
                    if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth) {
                        scrollRef.current.scrollLeft = 0;
                    }
                }
            }
        };
    
        interval = setInterval(startScrolling, 5); // Adjust speed if needed
    
        return () => clearInterval(interval);
    }, [isPaused]);
    return (
        // <div>
<div className="content">
    <div className="content-container">
        <div className="front-page">
            <img src="./images/image 40.png" alt=""/>
        </div>

        <div className="recent-keypoints mx-8 mt-5 pt-5 border-t-2 border-[#ceC3C3]/10 flex gap-5 justify-evenly flex-wrap">
      {keypoints.map((keypoint, index) => (
        <div key={index} className="slides w-full sm:w-1/2 lg:w-48% p-4 text-white flex flex-wrap items-center">
          <img src={keypoint.imgSrc} alt="" className="h-12 w-auto" />
          <ul className="w-4/5">
            <h3 className="font-semibold text-lg">{keypoint.title}</h3>
            {keypoint.points.map((point, i) => (
              <li key={i} className="text-sm">{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>

        <div className="home2-card-container">
            <div className="home2-content">
                <div className="start-card-content-box">
                    <h2>Director Message</h2>
                    <p>Professor Prem Lal Patel, Director, VNIT, Nagpur took over the additional charge as Director of IIIT, Nagpur on 1st October, 2024.  He is Professor (HAG) of Hydraulics and Water Resources in Department of Civil Engineering, Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat. He served as Deputy Director of the Institute (SVNIT) during Sept 17, 2019 to Sept. 16, 2022. He worked as Dean (PG), Dean (R&C), Dean (Academic) and the Head, Dept. of Civil Engineering at SVNIT Surat.
                        Prior to joining SVNIT in 2007, he served as Associate Professor, Civil Engineering Department in Delhi College of Engineering (now DTU) for eight years. Prior to working at DCE, he served as Assistant Executive Engineer (Civil) in Border Roads Organization (BRO), Ministry of Road Transport and Highways of India, Govt. of India from 1995-1999.
                        He did his Bachelors in Civil Engineering from Government Engineering College, Rewa, Madhya Pradesh, India and then, pursued his Master and Doctoral Degrees in Civil Engineering from Indian Institute of Technology Roorkee, India (the then University of Roorkee).
                        His research areas include River Mechanics and Flood Control; Hydrological Modelling and optimization of water systems; and Impact of climate change on water resources system. He guided 14 Doctoral Theses, 49 Master Theses and executed more than six high values sponsored research projects and more than 25 Consultancy Projects. He has more than 260 papers in peer-reviewed journals and conferences of repute. He is a member of various Technical Societies and Expert Committees. Prof. Patel visited various countries like the United States of America, Netherlands, China, Italy, Japan and Dubai for presenting his research work.
                         
                        He was earlier in climate changing working group of IAHR dealing with Fluvial Mechanism. He is also Fellow member of Indian Society for Hydraulics, Indian Water Resources Society and Institution of Civil Engineers, India. He has been instrumental in setting up a Centre of Excellence (CoE) on Water Resources & Flood Management in the SVNIT Surat through research grant from World Bank sponsored TEQIP-II.</p>
                </div>
            </div>
    
            <div className="home2-img">
                <img src="./images/image 18.png" alt="Description of Image"/>
            </div>
        </div>

        <div className="institute-news p-6 bg-gray-100">
      <div className="heading flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">INSTITUTE NEWS</h2>
        <button className="text-blue-500 hover:underline flex items-center">
          <a href="">VIEW ALL NEWS</a>
          <img
            src="/images/angle-right.png"
            alt=""
            width={20}
            height={20}
            className="ml-2"
          />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsData.map((item, index) => (
          <div key={index} className="slide bg-white p-4 shadow-lg rounded-lg">
            <img
              src={item.imgSrc}
              alt={item.title}
              width={300}
              height={200}
              className="rounded-md"
            />
            <h4 className="text-lg font-semibold mt-2">{item.title}</h4>
            <p className="text-gray-600 mt-1">{item.description}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="faculty">
            <div className="heading">
                <h1>EXCEPTIONAL FACULTY</h1>
                <p>IIIT Nagpur faculty members are all exceptional scholars in their disciplines who are expected to teach as well as engage in research. Faculty work closely with undergraduates in the supervision of junior year independent work and senior theses.</p>
            </div>
        </div>
        <h2 className="custom-h2">FACULTY ACHIEVEMENTS</h2>
        
    <div
      className="overflow-hidden w-full relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={() => setIsPaused(!isPaused)}
    >
      <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide p-6">
        {cards.map((card, index) => (
          <div key={index} className="w-72 bg-white rounded-2xl shadow-md p-4 flex-shrink-0">
            <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{card.description}</p>
            <img
              src={card.image}
              alt="Card Image"
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <div className="text-sm font-medium text-gray-500">{card.owner}</div>
          </div>
        ))}
      </div>
    </div>

        <div className="student-life">
            <img src="./images/students-life.jpg" alt=""/>
            <div className="slide">
                <h2>STUDENT LIFE AT IIIT</h2>
                <p>IIIT brings together undergraduate and graduate students from all backgrounds, and every corner of the earth, to share their experiences and perspectives with one another. Make your mark as part of our vibrant community.</p>
                <button>
                    <a href="">
                        Learn More
                        
                    </a>
                </button>
            </div>
        </div>

        <div className="upcoming-events bg-white mt-5 p-5 border-t border-black/30">
      <h2 className="border-b-2 border-orange-500 pb-2">UPCOMING EVENTS</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <div key={index} className="w-full p-4">
            <div className="slide p-5 shadow-lg rounded-lg">
              <div className="date text-xl font-bold mb-3">{event.date}</div>
              <div className="info flex flex-col">
                <h5 className="text-lg font-semibold">{event.title}</h5>
                <p className="text-gray-600">{event.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    


        <div className="fests mt-5 p-5 border-t border-black/30">
      <h2 className="text-white">Fests</h2>
      <div className="flex flex-wrap -mx-4">
        {festData.map((fest, index) => (
          <div key={index} className="w-full md:w-1/3 px-4 mb-6">
            <div className="slide bg-gray-700 text-white p-5 rounded-lg flex flex-col items-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              <h3 className="text-xl">{fest.name}</h3>
              <h5 className="text-sm mb-5">{fest.type}</h5>
              <ul className="list-none space-y-2">
                {fest.details.map((detail, idx) => (
                  <li key={idx}>🔹 {detail}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>

    </div>
</div>
       
    );
}

export default Home;
