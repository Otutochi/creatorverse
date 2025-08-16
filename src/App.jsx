import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import ShowCreators from './pages/ShowCreators';
import AddCreator from './pages/AddCreator';
import ViewCreator from './pages/ViewCreator';
import EditCreator from './pages/EditCreator';

import './App.css';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index={true} element = {<ShowCreators />} />
            <Route path="/addCreator" element = {<AddCreator />} />
            <Route path="/viewCreator/:id" element = {<ViewCreator />} />
            <Route path="/editCreator/:id" element = {<EditCreator />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
