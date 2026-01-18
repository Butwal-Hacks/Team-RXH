import NavBar from './Components/NavBar/NavBar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SignIn from './Components/SignIn/SignIn'
import "./assets/Style/App.css"
import Stories from './Components/Stories/Stories'
import Therapist from './Components/Therapist/Therapist'
import Comment from './Components/Container/Comments'
import CreatePost from './Components/CreatePost/CreatePost'
import SOSPage from './Components/SOS/SOSPage'

function App() {

  return (
    <>
      <Router>
        <NavBar />
        <div className='Container'>
          <Routes >
            <Route path="/" element={<Stories />} />
            <Route path="/stories" >
              <Route index element={<Stories />} />
              <Route path=":postId/comments" element={<Comment />} />
              <Route path="createPost" element={<CreatePost />} />
            </Route>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/safety" element={<SOSPage />} />
            <Route path="/therapist" element={<Therapist />} />
          </Routes>

        </div>
      </Router>
    </>
  )
}

export default App
