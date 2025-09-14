import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            <h1>Welcome to the AI Tool</h1>
            <p>Your one-stop solution for generating, analyzing, and optimizing content.</p>
            <p>Whether you're a small business, student, or content creator, our tool is designed to help you succeed.</p>
            <h2>Features</h2>
            <ul>
                <li>Content Generation</li>
                <li>Data Analysis</li>
                <li>Performance Optimization</li>
            </ul>
            <h2>Get Started</h2>
            <p>Explore our features and see how we can assist you:</p>
            <ul>
                <li><Link to="/generate">Generate Content</Link></li>
                <li><Link to="/analyze">Analyze Data</Link></li>
                <li><Link to="/optimize">Optimize Performance</Link></li>
            </ul>
        </div>
    );
};

export default Home;