import {useState , useEffect} from 'react'

function Meals() {

    const[meals, setMeals] = useState([])

    async function getMealsList() {
        try{
            const res = await fetch ("https://api.freeapi.app/api/v1/public/meals")
            const data = await res.json();
            console.log(data.data.data)
            setMeals(data.data.data)
        }
        catch(err){
            console.log(err)
        }
    }

    useEffect(() => {
        getMealsList()
    },[])

  return (
    <div className='cards'>
       {meals.map((meal)  => (
      <div className="card" key={meal.idMeal}>
        <img src= {meal.strMealThumb} alt={meal.strMeal} />
          <h2>{meal.strMeal}</h2>
          <p>{meal.strCategory}</p>
          <p>{meal.strArea}</p>
          <p>{meal.strInstructions.slice(0,120)}</p>
          <a href={meal.strYoutube} target="_blank" rel="noreferrer">
          ▶ Watch Recipe
        </a>
        </div>
       ))}
    </div>
  )
}

export default Meals
