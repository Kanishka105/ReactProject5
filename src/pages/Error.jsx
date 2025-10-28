
import {  useRouteError } from 'react-router-dom'

import Back from '../components/Back';

export default function Error() {
  
    const err=useRouteError();
   
  return (
    <div className="bg-stone-100 ">
    
    <div className="section p-4 ">
      <p className="text-lg">Something went wrong😥</p>
      <p className="text-sm mt-1">{err.data|| err.message}</p>
     <Back label="Go Back" url={-1}></Back>
    </div>
   
    </div>
  )
}
