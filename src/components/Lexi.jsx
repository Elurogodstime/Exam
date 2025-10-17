import React from 'react'
import { useState } from 'react'
import "./num.css"

export const Lexi = () => {

  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState(0);
  const [select, setSelect] = useState("");
  const [final, setFinal] = useState(0);

  const questions = [
  {
    question: "1. The largest planet in our solar system is:",
    options: ["Earth", "Jupiter", "Saturn", "Neptune"],
    answer: "Jupiter"
  },
  {
    question: "2. The currency of Japan is:",
    options: ["Yen", "Dollar", "Yuan", "Peso"],
    answer: "Yen"
  },
  {
    question: "3. The longest river in the world is:",
    options: ["Nile", "Amazon", "Yangtze", "Mississippi"],
    answer: "Nile"
  },
  {
    question: "4. The Great Wall of China was built to protect China from:",
    options: ["Mongols", "Indians", "Persians", "Japanese"],
    answer: "Mongols"
  },
  {
    question: "5. The smallest continent by area is:",
    options: ["Europe", "Australia", "South America", "Antarctica"],
    answer: "Australia"
  },
  {
    question: "6. The capital of Canada is:",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: "Ottawa"
  },
  {
    question: "7. Who invented the telephone?",
    options: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla", "Isaac Newton"],
    answer: "Alexander Graham Bell"
  },
  {
    question: "8. The chemical symbol for Gold is:",
    options: ["Ag", "Au", "Go", "Gd"],
    answer: "Au"
  },
  {
    question: "9. The first man to step on the moon was:",
    options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "Michael Collins"],
    answer: "Neil Armstrong"
  },
  {
    question: "10. The largest ocean on Earth is:",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific"
  },
  {
    question: "11. The fastest land animal is:",
    options: ["Tiger", "Cheetah", "Lion", "Leopard"],
    answer: "Cheetah"
  },
  {
    question: "12. The author of Harry Potter is:",
    options: ["J.R.R. Tolkien", "J.K. Rowling", "Stephen King", "George R.R. Martin"],
    answer: "J.K. Rowling"
  },
  {
    question: "13. The tallest mountain in the world is:",
    options: ["K2", "Mount Everest", "Kilimanjaro", "Denali"],
    answer: "Mount Everest"
  },
  {
    question: "14. Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Korea", "Thailand"],
    answer: "Japan"
  },
  {
    question: "15. The organ that pumps blood through the body is the:",
    options: ["Brain", "Lungs", "Heart", "Liver"],
    answer: "Heart"
  },
  {
    question: "16. The hardest natural substance on Earth is:",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: "Diamond"
  },
  {
    question: "17. The main gas found in the air we breathe is:",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: "Nitrogen"
  },
  {
    question: "18. The largest desert in the world is:",
    options: ["Sahara", "Gobi", "Arabian", "Kalahari"],
    answer: "Sahara"
  },
  {
    question: "19. The hottest planet in our solar system is:",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: "Venus"
  },
  {
    question: "20. The currency of the United Kingdom is:",
    options: ["Dollar", "Pound Sterling", "Euro", "Franc"],
    answer: "Pound Sterling"
  },
  {
    question: "21. The national flower of Nigeria is:",
    options: ["Rose", "Costus spectabilis", "Hibiscus", "Sunflower"],
    answer: "Costus spectabilis"
  },
  {
    question: "22. The capital of France is:",
    options: ["Madrid", "Paris", "Rome", "Berlin"],
    answer: "Paris"
  },
  {
    question: "23. The study of living organisms is called:",
    options: ["Physics", "Chemistry", "Biology", "Geology"],
    answer: "Biology"
  },
  {
    question: "24. The first president of the United States was:",
    options: ["Abraham Lincoln", "George Washington", "John Adams", "Thomas Jefferson"],
    answer: "George Washington"
  },
  {
    question: "25. The first woman to fly solo across the Atlantic was:",
    options: ["Amelia Earhart", "Marie Curie", "Florence Nightingale", "Jane Austen"],
    answer: "Amelia Earhart"
  },
  {
    question: "26. The largest animal on Earth is:",
    options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: "Blue Whale"
  },
  {
    question: "27. The country with the largest population is:",
    options: ["China", "India", "USA", "Indonesia"],
    answer: "India"
  },
  {
    question: "28. The study of the Earth's structure is called:",
    options: ["Biology", "Geology", "Astronomy", "Chemistry"],
    answer: "Geology"
  },
  {
    question: "29. The first man in space was:",
    options: ["Neil Armstrong", "Yuri Gagarin", "John Glenn", "Alan Shepard"],
    answer: "Yuri Gagarin"
  },
  {
    question: "30. The biggest island in the world is:",
    options: ["Borneo", "Madagascar", "Greenland", "Australia"],
    answer: "Greenland"
  },
  {
    question: "31. The human body has how many bones?",
    options: ["206", "205", "210", "208"],
    answer: "206"
  },
  {
    question: "32. The primary colors are:",
    options: ["Red, Green, Blue", "Red, Yellow, Blue", "Orange, Green, Purple", "Black, White, Gray"],
    answer: "Red, Yellow, Blue"
  },
  {
    question: "33. The inventor of the light bulb was:",
    options: ["Nikola Tesla", "Thomas Edison", "Albert Einstein", "Benjamin Franklin"],
    answer: "Thomas Edison"
  },
  {
    question: "34. The human brain is protected by the:",
    options: ["Rib cage", "Skull", "Spine", "Skin"],
    answer: "Skull"
  },
  {
    question: "35. The largest organ in the human body is the:",
    options: ["Heart", "Brain", "Skin", "Liver"],
    answer: "Skin"
  },
  {
    question: "36. The capital of Italy is:",
    options: ["Venice", "Florence", "Rome", "Milan"],
    answer: "Rome"
  },
  {
    question: "37. The gas used by plants during photosynthesis is:",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: "Carbon dioxide"
  },
  {
    question: "38. Which planet is known as the Red Planet?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "39. The first World War began in:",
    options: ["1912", "1914", "1916", "1918"],
    answer: "1914"
  },
  {
    question: "40. The coldest continent on Earth is:",
    options: ["Asia", "Antarctica", "Europe", "North America"],
    answer: "Antarctica"
  },
  {
    question: "41. The most spoken language in the world is:",
    options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
    answer: "Mandarin Chinese"
  },
  {
    question: "42. The national animal of Nigeria is:",
    options: ["Eagle", "Horse", "Lion", "Elephant"],
    answer: "Eagle"
  },
  {
    question: "43. The author of Things Fall Apart is:",
    options: ["Wole Soyinka", "Chinua Achebe", "Chimamanda Adichie", "Ngugi wa Thiong’o"],
    answer: "Chinua Achebe"
  },
  {
    question: "44. The capital of Nigeria is:",
    options: ["Lagos", "Abuja", "Port Harcourt", "Kano"],
    answer: "Abuja"
  },
  {
    question: "45. The process by which plants make food is called:",
    options: ["Respiration", "Transpiration", "Photosynthesis", "Germination"],
    answer: "Photosynthesis"
  },
  {
    question: "46. The largest continent on Earth is:",
    options: ["Africa", "Asia", "Europe", "North America"],
    answer: "Asia"
  },
  {
    question: "47. The organ responsible for filtering blood in humans is:",
    options: ["Heart", "Liver", "Kidneys", "Lungs"],
    answer: "Kidneys"
  },
  {
    question: "48. The fastest bird in the world is:",
    options: ["Eagle", "Falcon", "Ostrich", "Hawk"],
    answer: "Falcon"
  },
  {
    question: "49. The headquarters of the United Nations is in:",
    options: ["London", "Geneva", "Paris", "New York"],
    answer: "New York"
  },
  {
    question: "50. The Earth revolves around the Sun once every:",
    options: ["24 hours", "30 days", "365 days", "12 hours"],
    answer: "365 days"
  }
];


function change(){
  if(questions[current].answer){
    setResult(result + 1)
  }if(current + 1 < questions.length){
    setCurrent(current + 1)
    setSelect("")
  }else{
    setFinal(result)
  }
}

function Back(){
  if(questions[current].answer){
    setResult(result - 1)
  }if(current - 1 < questions.length){
    setCurrent(current - 1)
    setSelect("")
  }else{
    setFinal(result)
  }
}

const numbers = Array.from({length:50}, (_,i) => i + 1);

function number(){
  alert("This section is coming soon....")
}

  return (
    <>
    
    
    <div className='p-10'>

    {!final?(


      <div >

        

          <div>
              
       <h1 className='text-3xl font-semibold'> {questions[current].question}</h1>

        <div>
          {questions[current].options.map((option)=>
            <ul>
              <li >
                <input className='my-4' type="radio" 
                name="options" 
                value={option}
                id="options" 
                />
                {option}
              </li>
            </ul>
          )}
        </div>

        <div className='my-10 flex gap-90 flex-wrap max-sm:gap-2' >

          <div>
            <button onClick={Back} className='bg-blue-800 px-7 py-2 text-red-50 '>
            {current - 1 === questions.length ? "Submit" : "Previous"}
          </button>
          </div>

           <div>
            <button onClick={change} className='bg-blue-800 px-5 py-2 text-red-50 '>
            {current + 1 === questions.length ? "Submit" : "Next"}
          </button>
          </div>
          
        </div>
          </div>
      
       


          

           <div className='bg-blue-800 p-5 flex flex-wrap gap-4 numbers'>
            {numbers.map((num)=>
            <button onClick={number} className='text-red-50 bg-blue-500 px-3 py-2 '>{num}</button>
            )}
          </div>

          <div className="col bg-blue-800 p-5">
            <p className='flex justify-center text-amber-50 uppercase'>Thank you for taking this exam...</p>
          </div>

           


      </div>



) : (

  <div className='flex place-content-center flex-wrap'>
            <h1 className='flex-wrap p-40 text-3xl font-bold rounded-2xl text-red-50 shadow-2xl shadow-blue-700 bg-blue-800 flex  place-content-center '>
              Your Score : {result} / {questions.length}
            </h1>
  </div>
         

        )}

        

    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}
