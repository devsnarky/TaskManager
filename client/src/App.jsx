import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {Toaster} from "sonner";
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login';
import Tasks from './pages/Tasks.jsx';
import Users from './pages/Users.jsx';
import {Bin} from './pages/Bin.jsx';
import TaskDetails from './pages/TaskDetails.jsx';

function Layout(){
  const user =""

  const location = useLocation()

  return user ? (
    <div className="w-full h-screen flex flex-col md:flex-row">
      <div className="w-1/5 h-screen bg-white sticky top-0 hidden md:block">
        {/* <Sidebar /> component */}
      </div>
      {/* <MobileSidebar /> component */}

      <div className="flex-1 overflow-y-auto">
        {/* <NavBar /> component */}

        <div className="p-4 2xl:px-10">
          <Outlet />
        </div>
      </div>
    </div>
  ): (
    <Navigate  to="/login" state={{ from: location }} replace />
  )
}

function App() {

  return (
    <main className='w-full min-h-screen bg-[#f9f9f9]'>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/tasks' element={<Tasks />} />
            <Route path='/completed/:status' element={<Tasks />} />
            <Route path='/in-progress/:status' element={<Tasks />} />
            <Route path='/to-do/:status' element={<Tasks />} />
            <Route path='/team' element={<Users />} />
            <Route path='/binned' element={<Bin />} />
            <Route path='/task/:id' element={<TaskDetails />} />
            
          </Route>
            <Route path='/login' element={<Login />} />
          
      </Routes>

      <Toaster richColors/>
    </main>
  );
}

export default App
