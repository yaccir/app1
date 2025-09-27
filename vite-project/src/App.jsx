import A from "./components/A";
import Contx from "./components/context";
export default function App()
{


  return(
    <div>
      i am app component 
     <Contx.Provider value={{JH:"HRTT",HY:"UIYIU"}}>
     <A/>

     </Contx.Provider>
      
    </div>
  )
}