import { BrowserRouter, Route, Switch } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import ProfilePage from './components/ProfilePage';
import HomePage from './components/HomePage';
import MembersInNeedPage from './components/MembersInNeedPage';
import NeedsPage from './components/NeedsPage';
import SelectNeedPage from './components/SelectNeedPage';
import AddNeedsPage from './components/AddNeedsPage';

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path='/' exact={true}>
          <LandingPage />
        </Route>
        <Route path='/login' exact={true}>
          <LoginPage />
        </Route>
        <Route path='/signup' exact={true}>
          <SignUpPage />
        </Route>
        <Route path='/profile' exact={true}>
          <ProfilePage />
        </Route>
        <Route path='/home' exact={true}>
          <HomePage />
        </Route>
        <Route path='/membersinneed' exact={true}>
          <MembersInNeedPage />
        </Route>
        <Route path='/needs' exact={true}>
          <NeedsPage />
        </Route>
        <Route path='/select-need' exact={true}>
          <SelectNeedPage />
        </Route>
        <Route path='/add-needs' exact={true}>
          <AddNeedsPage />
        </Route>
      </Switch>
    </BrowserRouter>
  );
}

export default App;
