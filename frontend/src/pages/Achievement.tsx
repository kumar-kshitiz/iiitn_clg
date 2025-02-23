import React, { useEffect, useRef } from "react";
import "../styles/home.css";

const cseAchievements = [
  {
    year: "2020",
    text: "Students from 2nd Year CSE S Arvind, Anshika Jain under the guidance of Dr. Nidhi Lal and Dr. Mayuri Digalwar, Assistant Professor in Dept. of CSE published paper titled <b>Insurance Claim Prediction Approach Using Machine Learning based Logistic Regression</b>, IEEE International Conference on Measurement, Instrumentation, Control and Automation (#48462) (ICMICA 2020) April 2, 2020 to April 4,2020 , NIT Kurukshetra, Accepted. ",
    image: "Group 117.png",
    owner: "Arvind, Anshika Jain",
  },
  {
    year: "2020",
    text: "Students from 2nd Year CSE Varun Shirbhayye, Deepesh Kurmi, Siddharth Dyavanapalli, A. Sai Hari Prasad under the guidance of Dr. Nidhi Lal, Assistant Professor in Dept. of CSE published paper titled An Accurate Prediction of MPG (Miles Per Gallon) using Linear Regression Model of Machine Learning,  In 2020 International Conference on Computer Communication and Informatics (ICCCI), pp. 1-5. IEEE, 2020.",
    image: "Group 117.png",
    owner: "Varun Shirbhayye, Deepesh Kurmi, Siddharth Dyavanapalli",
  },
  {
    year: "AMD",
    text: "Student from 2nd Year CSE Apurv Chandel and students from 4th Year ECE Aniruddha Gawate and Sahil Kesharwani published paper titled Economic Ramification Due To COVID-19,  Available at SSRN 3598972 (2020). ",
    image: "Group 117.png",
    owner: "Apurv Chandel, Aniruddha Gawate, Sahil Kesharwani",
  },
  {
    year: "AMD",
    text: "Student from 2nd Year CSE Apurv Chandel and students from 4th Year ECE Aniruddha Gawate and Sahil Kesharwani published paper titled Economic Ramification Due To COVID-19,  Available at SSRN 3598972 (2020). ",
    image: "Group 117.png",
    owner: "Apurv Chandel, Aniruddha Gawate, Sahil Kesharwani",
  },

];

const eceAchievements = [
  {
    year: "2021",
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit...",
    image: "Group 118.png",
    owner: "John Doe, enventa user",
  },
  {
    year: "2021",
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit...",
    image: "Group 118.png",
    owner: "John Doe, enventa user",
  },
  {
    year: "Intel",
    text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit...",
    image: "Group 118.png",
    owner: "John Doe, enventa user",
  },
];

const InfiniteScroll = ({ achievements, title }) => {
  const scrollWrapperRef = useRef(null);
  const scrollSpeed = 1;

  useEffect(() => {
    const wrapper = scrollWrapperRef.current;
    wrapper.innerHTML += wrapper.innerHTML;
    let scrollLeft = 0;

    const autoScroll = () => {
      scrollLeft += scrollSpeed;
      if (scrollLeft >= wrapper.scrollWidth / 2) {
        scrollLeft = 0;
      }
      wrapper.style.transform = `translateX(-${scrollLeft}px)`;
      requestAnimationFrame(autoScroll);
    };

    requestAnimationFrame(autoScroll);
  }, []);

  return (
    <div className="w-full py-4 custom-scroll">
      <h1 className="text-xl font-bold text-center text-white">{title}</h1>
      <div className="relative w-[98%] mx-auto mt-5">
        <div
          className="flex gap-5 w-max animate-scroll"
          ref={scrollWrapperRef}
        >
          {achievements.map((achieve, index) => (
            <div
              key={index}
              className="flex-none w-64 bg-[#333] rounded-lg shadow-md p-5 text-left text-white"
            >
              <h3 className="text-lg font-semibold text-gray-200">{achieve.year}</h3>
              <p className="mt-2 text-sm text-gray-300">{achieve.text}</p>
              
              <div className="mt-2 text-green-400 text-sm font-medium">{achieve.owner}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Achievement = () => {
  return (
    <div className="bg-[#151515] min-h-screen py-10">
      <InfiniteScroll achievements={cseAchievements} title="CSE ACHIEVEMENTS" />
      <InfiniteScroll achievements={eceAchievements} title="ECE ACHIEVEMENTS" />
    </div>
  );
};

export default Achievement;
