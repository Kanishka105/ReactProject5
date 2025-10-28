
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet, useNavigation } from 'react-router-dom'
import Loader from '../components/Loader';

export default function AppLayout() {
   const navigate=useNavigation();
    const isLoading=navigate.state==="loading";
  return (
    <div>
      {isLoading && <Loader/>}
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
