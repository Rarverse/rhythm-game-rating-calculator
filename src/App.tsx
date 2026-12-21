import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from "./pages/Home.tsx"
import './App.css'

function App() {

    return (
        <Routes>
            <Route element={<Layout pageTitle={"Title"} />}>
                <Route index element={<Home />} />
                <Route path="*" element={<Home />} />
            </Route>
        </Routes>
    )
}

export default App
