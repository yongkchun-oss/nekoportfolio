import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import ContentGenerator from './components/ContentGenerator';

const App = () => {
    return (
        <Router>
            <div>
                <Switch>
                    <Route path="/" exact component={Home} />
                    <Route path="/generate" component={ContentGenerator} />
                </Switch>
            </div>
        </Router>
    );
};

export default App;