import { Routes, Route } from 'react-router-dom';
import ChatPage from './pages/ChatPage';
import { Button } from "@/components/ui/button"
function App() {
  return (
    <div className="App">
      <Routes>
        {/* This makes ChatPage your "Home" screen for now */}
        <Route path="/" element={<ChatPage />} />
        <Route path ="/register" element={<RegisterPage />}/>
        <Route path = "/Login" element = {<LoginPage/>}/>
        <Button>Test Button</Button>
        {/* You can add your Login route here later */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
      </Routes>
    </div>
  );
}

export default App;