import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import HomeComponent from './components/HomeComponent'
import AboutComponent from '/components/AboutComponent'
import WorkComponent from './components/WorkComponent'
import ContactComponent from './components/ContactComponent'
import ResumeComponent from './components/ResumeComponent'

function App() {
    return (
        <div style={{ margin: 0, padding: 0, width: '100%' }}>
            <BrowserRouter>

                <HeaderComponent/>

                <Routes>
                    <Route path='/' element={<HomeComponent/>}></Route>
                    <Route path='/about' element={<AboutComponent/>}></Route>
                    <Route path='/work' element={<WorkComponent/>}></Route>
                    <Route path='/contact' element={<ContactComponent/>}></Route>
                    <Route path='/resume' element={<ResumeComponent/>}></Route>
                </Routes>

                <FooterComponent/>
                
            </BrowserRouter>
        </div>
    )
}

export default App