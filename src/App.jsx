import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Checklist from './pages/Checklist.jsx'
import Home from './pages/Home.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import NotFound from './pages/NotFound.jsx'
import Privacy from './pages/Privacy.jsx'
import Questions from './pages/Questions.jsx'
import Services from './pages/Services.jsx'
import Sources from './pages/Sources.jsx'
import TaskOverview from './pages/TaskOverview.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="task/:id" element={<TaskOverview />} />
        <Route path="task/:id/questions" element={<Questions />} />
        <Route path="task/:id/checklist" element={<Checklist />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="sources" element={<Sources />} />
        <Route path="about" element={<About />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
