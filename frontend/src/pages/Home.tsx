import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const Home: React.FC = () => {
  const [events, setEvents] = useState([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const data = {
    keypoints: [
      {
        imgSrc: "/images/deal.png",
        title: "INDUSTRY ACADEMIA COLLABORATION",
        points: [
          "Tie up with Tata Consultancy Services Ltd as Industry Partner.",
          "MoU with ESIEE Paris for exchange programmes."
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
    ],
    news: Array(3).fill({
      title: "Heading",
      description: "Rabinbach joined Princeton's faculty in 1996 and transferred to emeritus status in 2019. He served as director of the Humanities Council's Program in European Cultural Studies from 1998 to 2008.",
      imgSrc: "/images/news.jpg"
    }),
    cards: Array(8).fill({
      title: "AMD",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laborum id molestiae adipisci necessitatibus et, dolor labore ipsum quam distinctio nostrum quo sunt quos in iusto vitae saepe assumenda odit possimus!",
      image: "Group 117.png",
      owner: "Markfortez, enventa user"
    }),
    fests: [
      {
        name: 'TANTRAFIESTA',
        type: 'Technical Fest',
        details: ['Innovate. Compete. Excel.', 'Exciting Competitions & Hackathons', 'Workshops & Tech Talks', 'Project Exhibitions & Start-up Pitches', 'Networking & Collaborations', 'Fun & Entertainment']
      },
      {
        name: 'ABHIVYAKTI',
        type: 'Cultural Fest',
        details: ['Dance, Music & Drama Performances', 'Fashion Show & Traditional Attire Showcase', 'Art, Photography & Craft Exhibitions', 'Fun Games, Quizzes & Open Mic', 'Food & Cultural Stalls', 'Celebrity Appearances & Special Acts']
      },
      {
        name: 'KSHITIJ',
        type: 'Sports Fest',
        details: ['Thrilling Matches & Tournaments', 'Athletics & Track Events', 'Fun & Recreational Games', 'Fitness Challenges & Obstacle Courses', 'Team Bonding Activities & Esports Competitions', 'Victory Ceremonies & Prize Distributions']
      }
    ]
  };

  useEffect(() => {
    axios.get("http://localhost:3000/events").then(res => setEvents(res.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current && !isPaused) {
        scrollRef.current.scrollLeft += 1;
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    }, 5);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="relative w-full overflow-x-hidden">
      <div className="bg-[#1f2937] pt-[90px]">
        <div className="relative">
          <img 
            src="./images/campus.png" 
            alt=""
            className="w-full h-auto [mask-image:radial-gradient(circle,rgba(31,41,55,1)_50%,rgba(31,41,55,0.8)_75%,rgba(31,41,55,0)_100%)]"
          />
        </div>

        <div className="mx-2 sm:mx-8 mt-5 pt-5 border-t-2 border-[#ceC3C3]/10 flex gap-3 sm:gap-5 justify-evenly flex-wrap">
          {data.keypoints.map((keypoint, i) => (
            <div key={i} className="w-full sm:w-[48%] p-2 sm:p-4 text-white flex items-center flex-wrap">
              <img src={keypoint.imgSrc} alt="" className="h-8 sm:h-12 w-auto" />
              <ul className="w-full sm:w-4/5 ml-2 sm:ml-0">
                <h3 className="font-semibold text-base sm:text-lg">{keypoint.title}</h3>
                {keypoint.points.map((point, j) => (
                  <li key={j} className="text-xs sm:text-sm">{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap w-full mt-5">
          <div className="w-full sm:flex-1 flex items-center justify-center p-3 sm:p-5">
            <div className="w-full max-w-[95%] text-center text-white">
              <h2 className="text-xl sm:text-2xl bg-[#FF9800] mb-4">Director Message</h2>
              <p className="text-xs sm:text-sm px-2">
                Professor Prem Lal Patel, Director, VNIT, Nagpur took over the additional charge as Director of IIIT, Nagpur on 1st October, 2024. He is Professor (HAG) of Hydraulics and Water Resources in Department of Civil Engineering, Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat. He served as Deputy Director of the Institute (SVNIT) during Sept 17, 2019 to Sept. 16, 2022. He worked as Dean (PG), Dean (R&C), Dean (Academic) and the Head, Dept. of Civil Engineering at SVNIT Surat.
              </p>
            </div>
          </div>
          <div className="w-full sm:flex-1">
            <img src="./images/image 18.png" alt="Director" className="w-full h-auto" />
          </div>
        </div>

        <div className="p-3 sm:p-6 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl sm:text-2xl font-bold">INSTITUTE NEWS</h2>
            <button className="flex items-center text-black hover:bg-[#FF9800] hover:text-white rounded-lg transition-colors duration-300">
              <a href="" className="px-2 sm:px-3 py-2 text-sm sm:text-base">VIEW ALL NEWS</a>
              <img src="/images/angle-right.png" alt="" className="w-4 sm:w-5 h-4 sm:h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {data.news.map((item, i) => (
              <div key={i} className="bg-white p-3 sm:p-4 shadow-lg rounded-lg">
                <img src={item.imgSrc} alt={item.title} className="w-full h-[200px] sm:h-[250px] object-cover rounded-md" />
                <h4 className="text-base sm:text-lg font-semibold mt-2">{item.title} {i + 1}</h4>
                <p className="text-sm sm:text-base text-gray-600 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-white py-6 sm:py-10">
          <div className="flex flex-col sm:flex-row justify-evenly items-center min-h-[100px] sm:h-[150px] border-b-2 border-[#ceC3C3]/10 px-3 sm:px-8 text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl font-semibold whitespace-nowrap mb-4 sm:mb-0">EXCEPTIONAL FACULTY</h1>
            <p className="w-full sm:w-[40%] text-sm sm:text-base">IIIT Nagpur faculty members are all exceptional scholars in their disciplines who are expected to teach as well as engage in research.</p>
          </div>
        </div>

        <h2 className="text-white text-xl sm:text-2xl ml-3 sm:ml-5 mt-5">FACULTY ACHIEVEMENTS</h2>
        
        <div className="relative overflow-hidden w-full" 
          onMouseEnter={() => setIsPaused(true)} 
          onMouseLeave={() => setIsPaused(false)} 
          onClick={() => setIsPaused(!isPaused)}>
          <div ref={scrollRef} className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide p-3 sm:p-6">
            {data.cards.map((card, i) => (
              <div key={i} className="w-64 sm:w-72 bg-[#374151] rounded-2xl shadow-md p-3 sm:p-4 flex-shrink-0 text-white">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">{card.title}</h3>
                <p className="text-xs sm:text-sm mb-3">{card.description}</p>
                <img src={card.image} alt="Card" className="w-full h-32 sm:h-40 object-cover rounded-lg mb-3" />
                <div className="text-xs sm:text-sm font-medium text-[#018A44]">{card.owner}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[500px] flex items-center justify-end">
          <img src="./images/students-life.jpg" alt="Student Life" className="absolute inset-0 w-full h-full object-cover" />
          <div className="relative w-full sm:w-[35%] bg-white/80 m-3 sm:m-8 p-3 sm:p-5 border-t-4 border-[#FF9800]">
            <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">STUDENT LIFE AT IIIT</h2>
            <p className="text-sm sm:text-base mb-3 sm:mb-4">IIIT brings together undergraduate and graduate students from all backgrounds, and every corner of the earth, to share their experiences and perspectives with one another.</p>
            <a href="" className="text-[#FF9800] text-sm sm:text-base hover:text-black hover:underline">Learn More</a>
          </div>
        </div>

        <div className="bg-white mt-5 p-3 sm:p-5 border-t border-black/30">
          <h2 className="border-b-2 border-[#FF9800] pb-2 text-lg sm:text-xl">UPCOMING EVENTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-4">
            {events.map((event, i) => (
              <div key={i} className="p-2 sm:p-4">
                <div className="p-3 sm:p-5 shadow-lg rounded-lg">
                  <div className="text-lg sm:text-xl font-bold mb-3">{event.title}</div>
                  <div className="flex flex-col">
                    <h5 className="text-base sm:text-lg font-semibold">{event.description}</h5>
                    <p className="flex text-sm sm:text-base"><span className="font-semibold">Venue: </span>{event.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 p-3 sm:p-5 border-t border-black/30">
          <h2 className="text-white text-xl sm:text-2xl mb-4 sm:mb-6">Fests</h2>
          <div className="flex flex-wrap -mx-2 sm:-mx-4">
            {data.fests.map((fest, i) => (
              <div key={i} className="w-full md:w-1/3 px-2 sm:px-4 mb-4 sm:mb-6">
                <div className="bg-[#374151] text-white p-3 sm:p-5 rounded-lg flex flex-col items-center transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                  <h3 className="text-lg sm:text-xl">{fest.name}</h3>
                  <h5 className="text-xs sm:text-sm mb-3 sm:mb-5">{fest.type}</h5>
                  <ul className="space-y-1 sm:space-y-2 text-sm">
                    {fest.details.map((detail, j) => (
                      <li key={j} className="text-xs sm:text-sm">🔹 {detail}</li>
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
};

export default Home;