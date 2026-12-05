import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProgressProvider } from './state/ProgressProvider.jsx'
import AppShell from './components/AppShell.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Subject = lazy(() => import('./pages/Subject.jsx'))
const Session = lazy(() => import('./pages/Session.jsx'))
const Result = lazy(() => import('./pages/Result.jsx'))
const Plan = lazy(() => import('./pages/Plan.jsx'))
const MySessions = lazy(() => import('./pages/MySessions.jsx'))
const Progress = lazy(() => import('./pages/Progress.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<Home />} />
            <Route path="fag/:subjectId" element={<Subject />} />
            <Route path="okt/:subjectId/:topicId" element={<Session />} />
            <Route path="resultat" element={<Result />} />
            <Route path="planlegg" element={<Plan />} />
            <Route path="mine-okter" element={<MySessions />} />
            <Route path="fremgang" element={<Progress />} />
            <Route path="profil" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}
