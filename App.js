
import './App.css';
import Baner from './baner'
import Childcomponent from './Childcomponent';
import Climet from './Climet';
import Pokemon from './Pokemon';


function App() {
// here i am learning how to display variable name and array data display and also display object data
     let name="letsupgrade"

     let person={
        name:"saurabh",
        age:26,
        city:"mumbai"
        }

    //  let avengers=["thor","ironman","captain america"]
      let avengers=[
        {
          name:"thor",
          age:100,
        },
        {
          name:"ironman",
          age:200
        },
        {
          name:"hawkay",
          age:300
        }
      ]
      
  return (
    <div  className='container'>
       
       
       {/* <h1>{name}</h1>

       <h2>{person.name},{person.age},{person.city}</h2>

        {
            avengers.map((avenger,index)=>{
              return(
                <li key={index}>{avenger.name} {avenger.age}</li>
              )
            })
        } */}
       <Pokemon name="Pikachu" type="Elecric"/>
       <Pokemon name="Blastoise" type="water"/>
       <Childcomponent name="Happy" purpose="Interview"/>
       



      
       
       
       

       
      <Baner></Baner>
      <Climet></Climet> 

    </div>
  );
}
 export default App;
