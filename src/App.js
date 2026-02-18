import './App.css';
import React, {useState} from 'react'
import NavBar from './Components/NavBar';
import News from './Components/News';
import { HashRouter as Router, Routes, Route} from 'react-router-dom';
import LoadingBar from "react-top-loading-bar"; 

const App = () => {
  const pageSize = 9;
  const apiKey = process.env.REACT_APP_NEWS_API;
  const [progressBar,setProgressBar] = useState(0);
    return (
      <>
        <Router>
          <NavBar/>
          <LoadingBar
            color="#f11946"
            progress={progressBar}
          />
          <Routes>
            <Route path='/' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general" />}/>
            <Route path='/general' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general" />}/>
            <Route path='/business' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="business" pageSize={pageSize} country="us" category="business" />}/>
            <Route path='/entertainment' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="entertainment" pageSize={pageSize} country="us" category="entertainment" />}/>
            <Route path='/health' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="health" pageSize={pageSize} country="us" category="health" />}/>
            <Route path='/science' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="science" pageSize={pageSize} country="us" category="science" />}/>
            <Route path='/sports' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="sports" pageSize={pageSize} country="us" category="sports" />}/>
            <Route path='/technology' element={<News setProgressBar={setProgressBar} apiKey={apiKey} key="technologys" pageSize={pageSize} country="us" category="technology" />}/>
          </Routes>
        </Router>
      </>
    )
}

export default App;